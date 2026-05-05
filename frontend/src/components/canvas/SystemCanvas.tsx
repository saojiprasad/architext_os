"use client";

import { useCallback, useEffect, useMemo } from "react";
import {
  Background,
  Controls,
  MiniMap,
  ReactFlow,
  ReactFlowProvider,
  useReactFlow
} from "@xyflow/react";
import { Maximize2, MousePointer2 } from "lucide-react";
import { ArchitectureNode } from "@/components/canvas/ArchitectureNode";
import { useArchitectureStore } from "@/lib/store";
import type { ComponentKind } from "@/types/architecture";

export function SystemCanvas() {
  return (
    <ReactFlowProvider>
      <CanvasInner />
    </ReactFlowProvider>
  );
}

function CanvasInner() {
  const nodeTypes = useMemo(() => ({ architecture: ArchitectureNode }), []);
  const reactFlow = useReactFlow();
  const {
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    addNode,
    simulationRunning,
    tick
  } = useArchitectureStore();

  useEffect(() => {
    if (!simulationRunning) return;
    const id = window.setInterval(tick, 1250);
    return () => window.clearInterval(id);
  }, [simulationRunning, tick]);

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }, []);

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();
      const kind = event.dataTransfer.getData("application/architectos-kind") as ComponentKind;
      if (!kind) return;

      addNode(
        kind,
        reactFlow.screenToFlowPosition({
          x: event.clientX,
          y: event.clientY
        })
      );
    },
    [addNode, reactFlow]
  );

  return (
    <section className="relative h-full min-w-0 flex-1 overflow-hidden bg-grid bg-[length:28px_28px]">
      <div className="pointer-events-none absolute left-5 top-5 z-10 flex items-center gap-2 rounded-full border border-line bg-slate-950/70 px-3 py-2 text-xs text-slate-300 backdrop-blur-xl">
        <MousePointer2 size={14} className="text-cyan" />
        Drag components, connect ports, run chaos, watch metrics.
      </div>
      <button
        onClick={() => reactFlow.fitView({ padding: 0.2, duration: 600 })}
        className="absolute right-5 top-5 z-10 grid h-10 w-10 place-items-center rounded-md border border-line bg-slate-950/70 text-slate-200 backdrop-blur-xl transition hover:border-cyan/50 hover:text-cyan"
        title="Fit view"
      >
        <Maximize2 size={16} />
      </button>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onDrop={onDrop}
        onDragOver={onDragOver}
        fitView
        minZoom={0.18}
        maxZoom={1.8}
        defaultEdgeOptions={{ type: "smoothstep", animated: true }}
      >
        <Background color="rgba(148, 163, 184, 0.18)" gap={28} />
        <MiniMap
          pannable
          zoomable
          nodeColor={(node) => {
            const data = node.data as { failureMode?: string; utilization?: number };
            if (data.failureMode && data.failureMode !== "healthy") return "#ff6b81";
            if ((data.utilization ?? 0) > 0.8) return "#ffbf47";
            return "#28d3ff";
          }}
        />
        <Controls showInteractive={false} />
      </ReactFlow>
    </section>
  );
}
