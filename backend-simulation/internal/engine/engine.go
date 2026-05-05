package engine

import (
	"math"
	"sort"

	"github.com/architectos/architectos/backend-simulation/internal/model"
)

type Simulator struct{}

func New() *Simulator {
	return &Simulator{}
}

func (s *Simulator) Run(req model.SimulationRequest) model.SimulationSnapshot {
	multiplier := req.TrafficMultiplier
	if multiplier <= 0 {
		multiplier = 1
	}

	inboundByNode := make(map[string]int, len(req.Nodes))
	totalDemand := 0
	for _, edge := range req.Edges {
		rps := int(float64(edge.RPS) * multiplier)
		totalDemand += rps
		inboundByNode[edge.Target] += rps
	}

	totalCapacity := 1
	monthlyCost := 0
	results := make([]model.NodeResult, 0, len(req.Nodes))
	weightedLatency := 0.0
	queueLag := 0

	for _, node := range req.Nodes {
		replicas := max(node.Replicas, 1)
		capacity := max(node.CapacityRPS, 1) * replicas
		if node.FailureMode != model.Offline {
			totalCapacity += capacity
		}
		monthlyCost += node.CostUSD

		inbound := inboundByNode[node.ID]
		utilization := float64(inbound) / float64(capacity)
		utilization += failurePenalty(node.FailureMode)
		if utilization > 0.95 && node.FailureMode == model.Healthy {
			node.FailureMode = model.Overloaded
		}

		weightedLatency += float64(max(node.LatencyMS, 1)) * math.Max(0.15, utilization)
		if node.Kind == "kafka" || node.Kind == "queue" {
			queueLag += int(math.Max(0, utilization-0.7) * 1800)
		}

		results = append(results, model.NodeResult{
			ID:          node.ID,
			Label:       node.Label,
			Kind:        node.Kind,
			Utilization: round(utilization, 3),
			FailureMode: node.FailureMode,
			InboundRPS:   inbound,
		})
	}

	saturation := float64(totalDemand) / float64(totalCapacity)
	failureCount := 0
	for _, result := range results {
		if result.FailureMode != model.Healthy {
			failureCount++
		}
	}

	errorRate := math.Min(0.5, math.Max(0, saturation-1)*0.18+float64(failureCount)*0.018)
	p95 := int(weightedLatency/math.Max(1, float64(len(req.Nodes))) * (1 + math.Max(0, saturation-0.55)*2.3))
	throughput := int(float64(totalDemand) * (1 - errorRate))
	bottlenecks := bottlenecks(results)

	return model.SimulationSnapshot{
		RequestRate:    totalDemand,
		Throughput:     throughput,
		P95LatencyMS:   max(p95, 1),
		ErrorRate:      round(errorRate, 4),
		QueueLag:       queueLag,
		MonthlyCostUSD: monthlyCost,
		Bottlenecks:    bottlenecks,
		Recommendations: recommendations(
			bottlenecks,
			saturation,
			queueLag,
			errorRate,
		),
		Nodes: results,
	}
}

func failurePenalty(mode model.FailureMode) float64 {
	switch mode {
	case model.Offline:
		return 1.2
	case model.NetworkPartition:
		return 0.75
	case model.Degraded:
		return 0.35
	case model.Overloaded:
		return 0.45
	default:
		return 0
	}
}

func bottlenecks(results []model.NodeResult) []string {
	copyResults := append([]model.NodeResult(nil), results...)
	sort.Slice(copyResults, func(i, j int) bool {
		return copyResults[i].Utilization > copyResults[j].Utilization
	})

	out := make([]string, 0, 5)
	for _, result := range copyResults {
		if result.Utilization < 0.82 && result.FailureMode == model.Healthy {
			continue
		}
		out = append(out, result.Label)
		if len(out) == 5 {
			break
		}
	}

	return out
}

func recommendations(bottlenecks []string, saturation float64, queueLag int, errorRate float64) []string {
	out := make([]string, 0, 5)
	if saturation > 0.85 {
		out = append(out, "Increase replicas on hot stateless services and add autoscaling based on p95 latency.")
	}
	if queueLag > 1000 {
		out = append(out, "Add consumers, tune batch sizes, and isolate slow downstream dependencies to reduce queue lag.")
	}
	if errorRate > 0.02 {
		out = append(out, "Use circuit breakers, bounded retries, idempotency keys, and graceful degradation.")
	}
	if len(bottlenecks) > 0 {
		out = append(out, "Place caches or shards before the top bottleneck and validate the new path with a spike test.")
	}
	if len(out) == 0 {
		out = append(out, "System is stable under current load; increase traffic or inject a regional failure.")
	}
	return out
}

func round(value float64, places int) float64 {
	scale := math.Pow10(places)
	return math.Round(value*scale) / scale
}
