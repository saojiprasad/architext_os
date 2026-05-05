import type {
  ArchitectureEdge,
  ArchitectureNode,
  MetricPoint,
  SimulationSnapshot
} from "@/types/architecture";

const MAX_HISTORY = 48;

export function simulateArchitecture(
  nodes: ArchitectureNode[],
  edges: ArchitectureEdge[],
  previous: SimulationSnapshot,
  trafficMultiplier: number
): { nodes: ArchitectureNode[]; snapshot: SimulationSnapshot } {
  const liveNodes = nodes.filter((node) => node.data.failureMode !== "offline");
  const totalReplicaCapacity = liveNodes.reduce(
    (sum, node) => sum + node.data.config.capacityRps * node.data.config.replicas,
    1
  );
  const edgeDemand = edges.reduce((sum, edge) => sum + (edge.data?.rps ?? 0), 0);
  const requestRate = Math.max(1000, edgeDemand * trafficMultiplier * 0.09);
  const saturation = requestRate / totalReplicaCapacity;

  const updatedNodes = nodes.map((node) => {
    const inbound = edges
      .filter((edge) => edge.target === node.id)
      .reduce((sum, edge) => sum + (edge.data?.rps ?? 0), 0);
    const localCapacity = Math.max(1, node.data.config.capacityRps * node.data.config.replicas);
    const failurePenalty =
      node.data.failureMode === "network-partition"
        ? 0.65
        : node.data.failureMode === "degraded"
          ? 0.35
          : node.data.failureMode === "overloaded"
            ? 0.5
            : node.data.failureMode === "offline"
              ? 1
              : 0;
    const utilization = Math.min(1.5, inbound * trafficMultiplier * 0.6 / localCapacity + failurePenalty);

    return {
      ...node,
      data: {
        ...node.data,
        utilization,
        failureMode: utilization > 1.12 ? "overloaded" : node.data.failureMode
      }
    };
  });

  const latencyBase =
    updatedNodes.reduce((sum, node) => sum + node.data.config.latencyMs * Math.max(0.2, node.data.utilization), 0) /
    Math.max(1, updatedNodes.length);
  const failureImpact = updatedNodes.filter((node) => node.data.failureMode !== "healthy").length * 0.018;
  const p95Latency = Math.round(latencyBase * (1 + saturation * 2.4 + failureImpact * 8));
  const errorRate = Number(Math.min(0.38, saturation > 1 ? (saturation - 1) * 0.16 : failureImpact).toFixed(3));
  const throughput = Math.round(requestRate * (1 - errorRate));
  const cacheNodes = updatedNodes.filter((node) => typeof node.data.config.cacheHitRate === "number");
  const cacheHitRate =
    cacheNodes.length === 0
      ? 0
      : cacheNodes.reduce((sum, node) => sum + (node.data.config.cacheHitRate ?? 0), 0) / cacheNodes.length;
  const queueLag = Math.round(
    updatedNodes
      .filter((node) => typeof node.data.config.queueDepth === "number" || node.data.kind === "kafka")
      .reduce((sum, node) => sum + Math.max(0, node.data.utilization - 0.7) * 1200, 0)
  );
  const infraCost = Math.round(updatedNodes.reduce((sum, node) => sum + node.data.config.monthlyCostUsd, 0));

  const bottlenecks = updatedNodes
    .filter((node) => node.data.utilization > 0.85 || node.data.failureMode !== "healthy")
    .slice(0, 5)
    .map((node) => `${node.data.label} (${Math.round(node.data.utilization * 100)}%)`);

  const recommendations = buildRecommendations(updatedNodes, cacheHitRate, errorRate, queueLag);
  const now = new Date();
  const point: MetricPoint = {
    time: now.toLocaleTimeString([], { minute: "2-digit", second: "2-digit" }),
    latency: p95Latency,
    throughput,
    errors: Number((errorRate * 100).toFixed(1)),
    cost: infraCost,
    cacheHit: Math.round(cacheHitRate * 100),
    queueLag
  };

  return {
    nodes: updatedNodes,
    snapshot: {
      activeUsers: Math.round(requestRate * 24),
      requestRate: Math.round(requestRate),
      p95Latency,
      throughput,
      errorRate,
      infraCost,
      queueLag,
      cacheHitRate,
      bottlenecks,
      recommendations,
      metrics: [...previous.metrics.slice(-MAX_HISTORY + 1), point]
    }
  };
}

export function emptySnapshot(): SimulationSnapshot {
  return {
    activeUsers: 1000000,
    requestRate: 42000,
    p95Latency: 92,
    throughput: 39800,
    errorRate: 0.002,
    infraCost: 0,
    queueLag: 0,
    cacheHitRate: 0.88,
    bottlenecks: [],
    recommendations: ["Run a simulation tick to discover pressure points."],
    metrics: []
  };
}

function buildRecommendations(
  nodes: ArchitectureNode[],
  cacheHitRate: number,
  errorRate: number,
  queueLag: number
) {
  const recs: string[] = [];
  const overloaded = nodes.find((node) => node.data.utilization > 1);
  const db = nodes.find((node) => ["postgres", "mongodb"].includes(node.data.kind) && node.data.utilization > 0.8);
  const queue = nodes.find((node) => ["kafka", "queue"].includes(node.data.kind) && node.data.utilization > 0.75);

  if (overloaded) {
    recs.push(`Scale ${overloaded.data.label} horizontally or add a read-through cache before it.`);
  }
  if (db) {
    recs.push(`Shard or read-replicate ${db.data.label}; current pressure suggests hot partitions.`);
  }
  if (cacheHitRate < 0.75) {
    recs.push("Improve cache key design and TTL strategy to reduce database read amplification.");
  }
  if (queue || queueLag > 1500) {
    recs.push("Increase consumer concurrency and add dead-letter handling before queue lag cascades.");
  }
  if (errorRate > 0.02) {
    recs.push("Introduce circuit breakers, bounded retries, and graceful degradation for failing dependencies.");
  }

  return recs.length > 0 ? recs : ["Architecture is stable at this load. Try a spike or chaos event."];
}
