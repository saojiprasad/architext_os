from __future__ import annotations

from typing import Any


class CoachService:
    async def coach(self, prompt: str, architecture: dict[str, Any] | None = None) -> dict[str, Any]:
        nodes = architecture.get("nodes", []) if architecture else []
        edges = architecture.get("edges", []) if architecture else []
        metrics = architecture.get("metrics", {}) if architecture else {}

        risks = self._risks(nodes, metrics)
        recommendations = self._recommendations(nodes, edges, metrics)
        score = max(42, 94 - len(risks) * 9)
        answer = self._answer(prompt, nodes, edges, metrics, risks, recommendations)

        return {
            "answer": answer,
            "score": score,
            "risks": risks,
            "recommendations": recommendations,
        }

    async def generate(self, prompt: str, target_users: int) -> dict[str, Any]:
        scale = "massive" if target_users >= 50_000_000 else "growth"
        return {
            "answer": (
                f"For {prompt}, start with global DNS/CDN, edge API gateways, stateless services, "
                "Redis for hot reads, Kafka for async fanout, partitioned relational storage for durable state, "
                "object storage for media, and observability on every hop."
            ),
            "scale": scale,
            "nodes": [
                "client",
                "cdn",
                "api-gateway",
                "rate-limiter",
                "service",
                "redis",
                "kafka",
                "worker",
                "postgres",
                "object-storage",
                "search",
            ],
            "tradeoffs": [
                "Prefer eventual consistency for feeds and analytics.",
                "Keep payment, identity, and ledger flows strongly consistent.",
                "Use queues to absorb spikes and protect databases.",
            ],
        }

    def _risks(self, nodes: list[dict[str, Any]], metrics: dict[str, Any]) -> list[str]:
        risks: list[str] = []
        kinds = {node.get("data", {}).get("kind") for node in nodes}

        if "redis" not in kinds:
            risks.append("No cache tier detected, so read-heavy paths may overload the database.")
        if "kafka" not in kinds and "queue" not in kinds:
            risks.append("No durable async buffer detected, so bursts may cascade through synchronous calls.")
        if metrics.get("errorRate", 0) > 0.02:
            risks.append("Error rate is above healthy production thresholds.")
        if metrics.get("queueLag", 0) > 1500:
            risks.append("Queue lag indicates consumer backpressure or slow downstream dependencies.")

        return risks

    def _recommendations(
        self, nodes: list[dict[str, Any]], edges: list[dict[str, Any]], metrics: dict[str, Any]
    ) -> list[str]:
        recommendations = [
            "Add autoscaling policies based on p95 latency, queue depth, and CPU saturation.",
            "Define circuit breakers and bounded retries at every network boundary.",
            "Model failure domains explicitly: region, availability zone, cluster, and dependency.",
        ]

        if metrics.get("cacheHitRate", 1) < 0.8:
            recommendations.insert(0, "Improve cache hit rate with request coalescing and read-through caching.")
        if len(edges) > 8:
            recommendations.append("Capture distributed traces so cross-service latency remains explainable.")

        return recommendations

    def _answer(
        self,
        prompt: str,
        nodes: list[dict[str, Any]],
        edges: list[dict[str, Any]],
        metrics: dict[str, Any],
        risks: list[str],
        recommendations: list[str],
    ) -> str:
        return "\n\n".join(
            [
                f"Read of your prompt: {prompt}",
                f"Architecture shape: {len(nodes)} components and {len(edges)} links. "
                f"Current p95 is {metrics.get('p95Latency', 'unknown')}ms with "
                f"{round(metrics.get('errorRate', 0) * 100, 2)}% errors.",
                "Main risks: " + ("; ".join(risks) if risks else "no major production risks detected at this load."),
                "Next moves: " + " ".join(recommendations[:3]),
            ]
        )
