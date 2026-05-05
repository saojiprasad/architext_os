# ArchitectOS

ArchitectOS is an AI-powered Interactive System Design Simulator: a visual canvas for designing distributed systems, running traffic and failure simulations, watching live metrics, and getting architecture coaching.

This repository is scaffolded as a production-oriented monorepo. Dependencies are intentionally **not installed** in this workspace. Use `RUN_ON_ANOTHER_MACHINE.md` when you are ready to install and run it elsewhere.

## Apps

- `frontend` - Next.js 16 + React 20 canvas experience.
- `backend-api` - NestJS API gateway, auth, projects, templates, WebSocket collaboration.
- `backend-simulation` - Go simulation engine for traffic, capacity, latency, queues, and failures.
- `backend-ai` - FastAPI AI service for architecture generation, scoring, and tutoring.
- `infrastructure`, `kubernetes`, `terraform` - deployment and observability scaffolding.

## Current MVP Surface

- Drag/drop architecture canvas with React Flow.
- System templates for Netflix, YouTube, WhatsApp, Uber, Stripe, Discord, and more.
- Simulated latency, throughput, error rate, cost, cache hit ratio, and queue lag.
- Chaos actions for service kill, network partition, DB lag, and traffic spikes.
- AI copilot API surface with deterministic local fallback suggestions.
- Docker Compose stack for data stores and observability.

## Run Commands

See `RUN_ON_ANOTHER_MACHINE.md`.
