import { Injectable } from "@nestjs/common";

export interface SimulationRequest {
  nodes: Array<{
    id: string;
    data?: {
      label?: string;
      kind?: string;
      config?: {
        capacityRps?: number;
        replicas?: number;
        latencyMs?: number;
        monthlyCostUsd?: number;
      };
      failureMode?: string;
    };
  }>;
  edges: Array<{ source: string; target: string; data?: { rps?: number } }>;
  trafficMultiplier?: number;
}

@Injectable()
export class SimulationService {
  run(input: SimulationRequest) {
    const multiplier = input.trafficMultiplier ?? 1;
    const totalDemand = input.edges.reduce((sum, edge) => sum + (edge.data?.rps ?? 0), 0) * multiplier;
    const capacity = input.nodes.reduce((sum, node) => {
      const cfg = node.data?.config;
      return sum + (cfg?.capacityRps ?? 20000) * (cfg?.replicas ?? 1);
    }, 1);
    const saturation = totalDemand / capacity;
    const failed = input.nodes.filter((node) => node.data?.failureMode && node.data.failureMode !== "healthy");
    const p95Latency = Math.round(
      input.nodes.reduce((sum, node) => sum + (node.data?.config?.latencyMs ?? 20), 0) *
        (1 + Math.max(0, saturation - 0.45))
    );
    const errorRate = Math.min(0.42, Math.max(0, saturation - 1) * 0.22 + failed.length * 0.025);

    return {
      requestRate: Math.round(totalDemand),
      p95Latency,
      throughput: Math.round(totalDemand * (1 - errorRate)),
      errorRate,
      failedNodes: failed.map((node) => node.data?.label ?? node.id),
      bottlenecks: input.nodes
        .filter((node) => (node.data?.failureMode ?? "healthy") !== "healthy")
        .map((node) => node.data?.label ?? node.id),
      recommendations:
        saturation > 0.85
          ? ["Add replicas, insert cache tiers, shard hot databases, and protect dependencies with circuit breakers."]
          : ["Capacity is healthy. Increase load or run chaos experiments to test resilience."]
    };
  }

  exportKubernetes(input: SimulationRequest) {
    const services = input.nodes
      .filter((node) => node.data?.kind === "service" || node.data?.kind === "api-gateway")
      .map((node) => ({
        apiVersion: "apps/v1",
        kind: "Deployment",
        metadata: { name: slug(node.data?.label ?? node.id) },
        spec: {
          replicas: node.data?.config?.replicas ?? 3,
          selector: { matchLabels: { app: slug(node.data?.label ?? node.id) } },
          template: {
            metadata: { labels: { app: slug(node.data?.label ?? node.id) } },
            spec: {
              containers: [
                {
                  name: "app",
                  image: "ghcr.io/your-org/architectos-service:latest",
                  ports: [{ containerPort: 8080 }]
                }
              ]
            }
          }
        }
      }));

    return services;
  }
}

function slug(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}
