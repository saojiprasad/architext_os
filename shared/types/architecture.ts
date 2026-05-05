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

export type FailureMode = "healthy" | "degraded" | "offline" | "network-partition" | "overloaded";

export interface SimulationSnapshot {
  requestRate: number;
  throughput: number;
  p95LatencyMs: number;
  errorRate: number;
  queueLag: number;
  monthlyCostUsd: number;
  bottlenecks: string[];
  recommendations: string[];
}
