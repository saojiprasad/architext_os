# ArchitectOS Architecture

ArchitectOS uses a polyglot microservice architecture:

- Next.js frontend renders the infinite canvas, metrics, chaos controls, collaboration cursors, and AI copilot.
- NestJS API gateway owns auth, projects, collaboration WebSockets, API protection, exports, and service aggregation.
- Go simulation engine models traffic, latency, queues, capacity, and failures.
- FastAPI AI service provides architecture generation, scoring, interview coaching, and bottleneck analysis.
- PostgreSQL stores users and projects.
- Redis stores live simulation state and collaboration presence.
- ClickHouse stores time-series simulation metrics.
- Neo4j stores infrastructure relationship graphs.
- Qdrant stores AI memory and embeddings.

## Runtime Flow

1. User edits the architecture graph in the frontend.
2. Frontend sends graph updates to the API gateway and collaboration namespace.
3. API gateway streams simulation requests to the Go engine.
4. Simulation snapshots return to the frontend through HTTP or WebSockets.
5. Metrics are persisted to ClickHouse and exposed to Prometheus/Grafana.
6. AI service receives graph plus metrics and returns suggestions, scoring, and generated designs.

## Simulation Model

The current engine computes:

- node capacity from `capacityRps * replicas`
- inbound load from connected edges
- latency from weighted utilization
- queue lag from queue/Kafka pressure
- failures from explicit chaos state
- recommendations from saturation, error rate, and lag

The planned advanced engine adds actor scheduling, probabilistic network events, replication lag, consensus, retry storms, cache stampede modeling, and regional failover.
