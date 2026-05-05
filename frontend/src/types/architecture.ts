import type { Edge, Node } from "@xyflow/react";

export type ComponentKind =
  | "client"
  | "cdn"
  | "api-gateway"
  | "load-balancer"
  | "service"
  | "redis"
  | "postgres"
  | "mongodb"
  | "kafka"
  | "queue"
  | "worker"
  | "object-storage"
  | "search"
  | "websocket"
  | "rate-limiter";

export type FailureMode =
  | "healthy"
  | "degraded"
  | "offline"
  | "network-partition"
  | "overloaded";

export interface ComponentConfig {
  capacityRps: number;
  latencyMs: number;
  replicas: number;
  cacheHitRate?: number;
  queueDepth?: number;
  failureProbability: number;
  region: string;
  monthlyCostUsd: number;
}

export interface ArchitectureNodeData extends Record<string, unknown> {
  label: string;
  kind: ComponentKind;
  description: string;
  config: ComponentConfig;
  failureMode: FailureMode;
  utilization: number;
}

export type ArchitectureNode = Node<ArchitectureNodeData>;
export type ArchitectureEdge = Edge<
  {
  protocol: "https" | "grpc" | "tcp" | "kafka" | "redis" | "sql" | "s3";
  rps: number;
  latencyMs: number;
  } & Record<string, unknown>
>;

export interface MetricPoint {
  time: string;
  latency: number;
  throughput: number;
  errors: number;
  cost: number;
  cacheHit: number;
  queueLag: number;
}

export interface SimulationSnapshot {
  activeUsers: number;
  requestRate: number;
  p95Latency: number;
  throughput: number;
  errorRate: number;
  infraCost: number;
  queueLag: number;
  cacheHitRate: number;
  bottlenecks: string[];
  recommendations: string[];
  metrics: MetricPoint[];
}

export interface TemplateDefinition {
  id: string;
  name: string;
  icon: string;
  targetScale: string;
  description: string;
  nodes: ArchitectureNode[];
  edges: ArchitectureEdge[];
}
