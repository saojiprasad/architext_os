import type { ArchitectureNodeData, ComponentKind } from "@/types/architecture";

export const componentCatalog: Record<ComponentKind, Omit<ArchitectureNodeData, "label">> = {
  client: {
    kind: "client",
    description: "Users, devices, browsers, and mobile apps producing traffic.",
    config: {
      capacityRps: 100000000,
      latencyMs: 20,
      replicas: 1,
      failureProbability: 0,
      region: "global",
      monthlyCostUsd: 0
    },
    failureMode: "healthy",
    utilization: 0
  },
  cdn: {
    kind: "cdn",
    description: "Edge cache for static assets, video chunks, and regional acceleration.",
    config: {
      capacityRps: 1500000,
      latencyMs: 24,
      replicas: 180,
      cacheHitRate: 0.9,
      failureProbability: 0.001,
      region: "edge",
      monthlyCostUsd: 5200
    },
    failureMode: "healthy",
    utilization: 0
  },
  "api-gateway": {
    kind: "api-gateway",
    description: "Authentication, routing, quotas, and API policy enforcement.",
    config: {
      capacityRps: 260000,
      latencyMs: 18,
      replicas: 8,
      failureProbability: 0.003,
      region: "us-east-1",
      monthlyCostUsd: 1450
    },
    failureMode: "healthy",
    utilization: 0
  },
  "load-balancer": {
    kind: "load-balancer",
    description: "Distributes traffic across healthy application replicas.",
    config: {
      capacityRps: 500000,
      latencyMs: 9,
      replicas: 3,
      failureProbability: 0.001,
      region: "multi-az",
      monthlyCostUsd: 900
    },
    failureMode: "healthy",
    utilization: 0
  },
  service: {
    kind: "service",
    description: "Stateless microservice with horizontal autoscaling.",
    config: {
      capacityRps: 42000,
      latencyMs: 35,
      replicas: 12,
      failureProbability: 0.008,
      region: "us-east-1",
      monthlyCostUsd: 3600
    },
    failureMode: "healthy",
    utilization: 0
  },
  redis: {
    kind: "redis",
    description: "Low-latency cache and ephemeral coordination layer.",
    config: {
      capacityRps: 180000,
      latencyMs: 3,
      replicas: 3,
      cacheHitRate: 0.82,
      failureProbability: 0.006,
      region: "multi-az",
      monthlyCostUsd: 1100
    },
    failureMode: "healthy",
    utilization: 0
  },
  postgres: {
    kind: "postgres",
    description: "Relational source of truth with replicas and partitioning options.",
    config: {
      capacityRps: 32000,
      latencyMs: 22,
      replicas: 3,
      failureProbability: 0.004,
      region: "multi-az",
      monthlyCostUsd: 2600
    },
    failureMode: "healthy",
    utilization: 0
  },
  mongodb: {
    kind: "mongodb",
    description: "Document database for flexible content and activity payloads.",
    config: {
      capacityRps: 48000,
      latencyMs: 18,
      replicas: 5,
      failureProbability: 0.005,
      region: "multi-region",
      monthlyCostUsd: 3200
    },
    failureMode: "healthy",
    utilization: 0
  },
  kafka: {
    kind: "kafka",
    description: "Durable event streaming backbone for async workflows.",
    config: {
      capacityRps: 600000,
      latencyMs: 12,
      replicas: 6,
      queueDepth: 12000,
      failureProbability: 0.005,
      region: "multi-az",
      monthlyCostUsd: 4100
    },
    failureMode: "healthy",
    utilization: 0
  },
  queue: {
    kind: "queue",
    description: "Backpressure buffer for bursty workloads and retries.",
    config: {
      capacityRps: 250000,
      latencyMs: 15,
      replicas: 4,
      queueDepth: 8000,
      failureProbability: 0.004,
      region: "multi-az",
      monthlyCostUsd: 850
    },
    failureMode: "healthy",
    utilization: 0
  },
  worker: {
    kind: "worker",
    description: "Background compute fleet for fanout, transcoding, and async jobs.",
    config: {
      capacityRps: 26000,
      latencyMs: 80,
      replicas: 32,
      failureProbability: 0.01,
      region: "autoscaled",
      monthlyCostUsd: 5400
    },
    failureMode: "healthy",
    utilization: 0
  },
  "object-storage": {
    kind: "object-storage",
    description: "Durable blob storage for video, images, backups, and logs.",
    config: {
      capacityRps: 220000,
      latencyMs: 45,
      replicas: 12,
      failureProbability: 0.001,
      region: "global",
      monthlyCostUsd: 7400
    },
    failureMode: "healthy",
    utilization: 0
  },
  search: {
    kind: "search",
    description: "Search index for discovery, text lookup, and analytics slices.",
    config: {
      capacityRps: 76000,
      latencyMs: 28,
      replicas: 9,
      failureProbability: 0.006,
      region: "multi-az",
      monthlyCostUsd: 3100
    },
    failureMode: "healthy",
    utilization: 0
  },
  websocket: {
    kind: "websocket",
    description: "Long-lived connection tier for realtime collaboration and chat.",
    config: {
      capacityRps: 90000,
      latencyMs: 16,
      replicas: 18,
      failureProbability: 0.007,
      region: "regional",
      monthlyCostUsd: 2800
    },
    failureMode: "healthy",
    utilization: 0
  },
  "rate-limiter": {
    kind: "rate-limiter",
    description: "Token buckets, abuse protection, and per-tenant quota enforcement.",
    config: {
      capacityRps: 650000,
      latencyMs: 4,
      replicas: 5,
      failureProbability: 0.002,
      region: "edge",
      monthlyCostUsd: 780
    },
    failureMode: "healthy",
    utilization: 0
  }
};

export const paletteItems = Object.values(componentCatalog).map((item) => ({
  kind: item.kind,
  label: item.kind
    .split("-")
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join(" "),
  description: item.description
}));
