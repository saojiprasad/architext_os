package model

type FailureMode string

const (
	Healthy          FailureMode = "healthy"
	Degraded         FailureMode = "degraded"
	Offline          FailureMode = "offline"
	NetworkPartition FailureMode = "network-partition"
	Overloaded       FailureMode = "overloaded"
)

type Node struct {
	ID          string      `json:"id"`
	Label       string      `json:"label"`
	Kind        string      `json:"kind"`
	CapacityRPS int         `json:"capacityRps"`
	LatencyMS   int         `json:"latencyMs"`
	Replicas    int         `json:"replicas"`
	CostUSD     int         `json:"costUsd"`
	FailureMode FailureMode `json:"failureMode"`
}

type Edge struct {
	ID        string `json:"id"`
	Source    string `json:"source"`
	Target    string `json:"target"`
	Protocol  string `json:"protocol"`
	RPS       int    `json:"rps"`
	LatencyMS int    `json:"latencyMs"`
}

type SimulationRequest struct {
	Nodes             []Node  `json:"nodes"`
	Edges             []Edge  `json:"edges"`
	TrafficMultiplier float64 `json:"trafficMultiplier"`
	Seed              int64   `json:"seed"`
}

type NodeResult struct {
	ID          string      `json:"id"`
	Label       string      `json:"label"`
	Kind        string      `json:"kind"`
	Utilization float64     `json:"utilization"`
	FailureMode FailureMode `json:"failureMode"`
	InboundRPS   int         `json:"inboundRps"`
}

type SimulationSnapshot struct {
	RequestRate     int          `json:"requestRate"`
	Throughput      int          `json:"throughput"`
	P95LatencyMS    int          `json:"p95LatencyMs"`
	ErrorRate       float64      `json:"errorRate"`
	QueueLag        int          `json:"queueLag"`
	MonthlyCostUSD  int          `json:"monthlyCostUsd"`
	Bottlenecks     []string     `json:"bottlenecks"`
	Recommendations []string     `json:"recommendations"`
	Nodes           []NodeResult `json:"nodes"`
}
