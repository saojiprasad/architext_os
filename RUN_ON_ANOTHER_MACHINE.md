# ArchitectOS - Commands To Run On Another Machine

Do not run these commands on the current machine if you want to avoid installing dependencies here. These commands are intended for a clean development machine where ArchitectOS will be installed, bootstrapped, and run.

This repository now already contains the project scaffold:

```text
frontend
backend-api
backend-ai
backend-simulation
shared
packages
docs
kubernetes
terraform
infrastructure
observability
```

## 1. Required Tools On The Other Machine

Install these first:

```bash
git
docker
docker compose
node 22+
pnpm
go 1.23+
python 3.12+
```

Enable pnpm through Corepack:

```bash
corepack enable
corepack prepare pnpm@latest --activate
```

## 2. Run This Created Project

```bash
git clone <your-repo-url> architectos
cd architectos
cp .env.example .env
pnpm install
docker compose up -d
```

Run each service in separate terminals:

```bash
cd frontend
pnpm dev
```

```bash
cd backend-api
pnpm start:dev
```

```bash
cd backend-simulation
go mod download
go run ./cmd/simulation
```

Linux/macOS:

```bash
cd backend-ai
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Windows PowerShell:

```powershell
cd backend-ai
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

Open:

```text
Frontend:        http://localhost:3000
NestJS API:      http://localhost:4000
FastAPI AI:      http://localhost:8000/docs
Simulation gRPC: localhost:50051
Grafana:         http://localhost:3001
```

## 3. If You Need To Recreate The Project From Empty Folder

Create the monorepo folders:

```bash
mkdir architectos
cd architectos
mkdir backend-api backend-ai backend-simulation infrastructure kubernetes terraform docs shared packages
```

Create the frontend:

```bash
pnpm create next-app@latest frontend --ts --tailwind --eslint --app --src-dir --import-alias "@/*"
cd frontend
pnpm add next@16 react@20 react-dom@20 @xyflow/react zustand @tanstack/react-query framer-motion motion lucide-react recharts d3 three @react-three/fiber @react-three/drei monaco-editor @monaco-editor/react socket.io-client next-themes class-variance-authority clsx tailwind-merge tailwindcss-animate
pnpm dlx shadcn@latest init
pnpm dlx shadcn@latest add button dialog sheet tabs dropdown-menu command tooltip badge card input textarea select slider switch separator scroll-area
cd ..
```

Create the NestJS API gateway:

```bash
pnpm dlx @nestjs/cli new backend-api --package-manager pnpm
cd backend-api
pnpm add @nestjs/config @nestjs/jwt @nestjs/passport @nestjs/websockets @nestjs/platform-socket.io @nestjs/throttler socket.io ioredis pg prisma @prisma/client class-validator class-transformer passport passport-jwt bcryptjs rxjs
pnpm add -D prisma
cd ..
```

Create the Go simulation engine:

```bash
cd backend-simulation
go mod init github.com/your-org/architectos/backend-simulation
go get google.golang.org/grpc google.golang.org/protobuf github.com/redis/go-redis/v9 github.com/prometheus/client_golang
mkdir -p cmd/simulation internal/engine internal/actors internal/metrics proto
cd ..
```

Create the Python AI service:

```bash
cd backend-ai
python -m venv .venv
source .venv/bin/activate
pip install fastapi uvicorn pydantic pydantic-settings openai anthropic langchain langgraph qdrant-client redis neo4j psycopg[binary] python-dotenv
pip freeze > requirements.txt
mkdir -p app/services app/agents app/api app/core
cd ..
```

For Windows PowerShell, replace the Python activation command with:

```powershell
.\.venv\Scripts\Activate.ps1
```

## 4. Environment Variables

Create `.env` in the repo root:

```env
NODE_ENV=development

NEXT_PUBLIC_API_URL=http://localhost:4000
NEXT_PUBLIC_AI_URL=http://localhost:8000
NEXT_PUBLIC_WS_URL=ws://localhost:4000

API_PORT=4000
AI_PORT=8000
SIMULATION_GRPC_PORT=50051

JWT_SECRET=replace-with-long-random-secret

POSTGRES_URL=postgresql://architectos:architectos@localhost:5432/architectos
REDIS_URL=redis://localhost:6379
CLICKHOUSE_URL=http://localhost:8123
NEO4J_URI=bolt://localhost:7687
NEO4J_USER=neo4j
NEO4J_PASSWORD=architectos
QDRANT_URL=http://localhost:6333

OPENAI_API_KEY=replace-if-using-openai
ANTHROPIC_API_KEY=replace-if-using-claude
OLLAMA_BASE_URL=http://localhost:11434
```

## 5. Docker Services To Include

Your `docker-compose.yml` should eventually include:

```text
postgres
redis
clickhouse
neo4j
qdrant
prometheus
grafana
loki
jaeger
backend-api
backend-ai
backend-simulation
frontend
```

Run everything with:

```bash
docker compose up --build
```

Stop everything with:

```bash
docker compose down
```

Reset local containers and volumes only when you intentionally want to delete local data:

```bash
docker compose down -v
```

## 6. Production Build Commands

```bash
cd frontend
pnpm build
pnpm start
```

```bash
cd backend-api
pnpm build
pnpm start:prod
```

```bash
cd backend-simulation
go build -o architectos-simulation ./cmd/simulation
./architectos-simulation
```

```bash
cd backend-ai
uvicorn app.main:app --host 0.0.0.0 --port 8000
```

## 7. Kubernetes And Terraform Later

Terraform:

```bash
cd terraform
terraform init
terraform plan
terraform apply
```

Kubernetes:

```bash
kubectl apply -f kubernetes/
kubectl get pods
kubectl get svc
```

Helm:

```bash
helm install architectos ./infrastructure/helm/architectos
```

## 8. Suggested Development Order

```text
1. Build frontend visual canvas first.
2. Add mock simulation data in frontend.
3. Build NestJS API and WebSocket gateway.
4. Add Go simulation engine.
5. Add FastAPI AI service.
6. Add Docker Compose databases.
7. Add observability stack.
8. Add export, collaboration, interview mode, and chaos mode.
```

## 9. Validation Commands

After dependencies are installed on the other machine, run:

```bash
pnpm typecheck
pnpm build
```

```bash
cd backend-simulation
go test ./...
```

```bash
cd backend-ai
python -m compileall app
```

On this current machine, these were intentionally not used for dependency installation. Go was not available and Python was not accessible, so full compile validation should happen on the other machine.
