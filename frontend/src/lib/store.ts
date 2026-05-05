"use client";

import {
  addEdge,
  applyEdgeChanges,
  applyNodeChanges,
  type Connection,
  type EdgeChange,
  type NodeChange,
  type XYPosition
} from "@xyflow/react";
import { create } from "zustand";
import { componentCatalog } from "@/lib/componentCatalog";
import { defaultTemplate } from "@/lib/templates";
import { emptySnapshot, simulateArchitecture } from "@/lib/simulation";
import type {
  ArchitectureEdge,
  ArchitectureNode,
  ComponentKind,
  FailureMode,
  SimulationSnapshot,
  TemplateDefinition
} from "@/types/architecture";

interface ArchitectureState {
  nodes: ArchitectureNode[];
  edges: ArchitectureEdge[];
  selectedTemplate: string;
  simulationRunning: boolean;
  trafficMultiplier: number;
  snapshot: SimulationSnapshot;
  onNodesChange: (changes: NodeChange[]) => void;
  onEdgesChange: (changes: EdgeChange[]) => void;
  onConnect: (connection: Connection) => void;
  addNode: (kind: ComponentKind, position: XYPosition) => void;
  applyTemplate: (template: TemplateDefinition) => void;
  setTrafficMultiplier: (value: number) => void;
  toggleSimulation: () => void;
  tick: () => void;
  triggerChaos: (mode: FailureMode) => void;
  healAll: () => void;
}

export const useArchitectureStore = create<ArchitectureState>((set, get) => ({
  nodes: defaultTemplate.nodes,
  edges: defaultTemplate.edges,
  selectedTemplate: defaultTemplate.id,
  simulationRunning: true,
  trafficMultiplier: 1,
  snapshot: emptySnapshot(),
  onNodesChange: (changes) =>
    set({
      nodes: applyNodeChanges(changes, get().nodes) as ArchitectureNode[]
    }),
  onEdgesChange: (changes) =>
    set({
      edges: applyEdgeChanges(changes, get().edges) as ArchitectureEdge[]
    }),
  onConnect: (connection) =>
    set({
      edges: addEdge(
        {
          ...connection,
          type: "smoothstep",
          animated: true,
          data: {
            protocol: "grpc",
            rps: 20000,
            latencyMs: 12
          }
        },
        get().edges
      ) as ArchitectureEdge[]
    }),
  addNode: (kind, position) => {
    const base = componentCatalog[kind];
    const id = `${kind}-${crypto.randomUUID()}`;
    const label = kind
      .split("-")
      .map((part) => part[0].toUpperCase() + part.slice(1))
      .join(" ");

    set({
      nodes: [
        ...get().nodes,
        {
          id,
          type: "architecture",
          position,
          data: {
            ...base,
            label,
            config: { ...base.config }
          }
        }
      ]
    });
  },
  applyTemplate: (template) =>
    set({
      nodes: template.nodes,
      edges: template.edges,
      selectedTemplate: template.id,
      snapshot: emptySnapshot()
    }),
  setTrafficMultiplier: (value) => set({ trafficMultiplier: value }),
  toggleSimulation: () => set({ simulationRunning: !get().simulationRunning }),
  tick: () => {
    const result = simulateArchitecture(
      get().nodes,
      get().edges,
      get().snapshot,
      get().trafficMultiplier
    );

    set({
      nodes: result.nodes,
      snapshot: result.snapshot
    });
  },
  triggerChaos: (mode) => {
    const candidates = get().nodes.filter((node) => node.data.kind !== "client");
    const target = candidates[Math.floor(Math.random() * candidates.length)];

    if (!target) return;

    set({
      nodes: get().nodes.map((node) =>
        node.id === target.id
          ? {
              ...node,
              data: {
                ...node.data,
                failureMode: mode
              }
            }
          : node
      )
    });
  },
  healAll: () =>
    set({
      nodes: get().nodes.map((node) => ({
        ...node,
        data: {
          ...node.data,
          failureMode: "healthy",
          utilization: Math.min(node.data.utilization, 0.72)
        }
      }))
    })
}));
