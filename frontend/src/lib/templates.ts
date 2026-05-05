import { componentCatalog } from "@/lib/componentCatalog";
import type {
  ArchitectureEdge,
  ArchitectureNode,
  ComponentKind,
  TemplateDefinition
} from "@/types/architecture";

function node(
  id: string,
  kind: ComponentKind,
  label: string,
  x: number,
  y: number,
  overrides: Partial<ArchitectureNode["data"]["config"]> = {}
): ArchitectureNode {
  const base = componentCatalog[kind];

  return {
    id,
    type: "architecture",
    position: { x, y },
    data: {
      ...base,
      label,
      config: {
        ...base.config,
        ...overrides
      }
    }
  };
}

function edge(
  id: string,
  source: string,
  target: string,
  protocol: ArchitectureEdge["data"]["protocol"],
  rps: number
): ArchitectureEdge {
  return {
    id,
    source,
    target,
    type: "smoothstep",
    animated: true,
    data: {
      protocol,
      rps,
      latencyMs: protocol === "grpc" ? 8 : protocol === "redis" ? 2 : 16
    }
  };
}

export const architectureTemplates: TemplateDefinition[] = [
  {
    id: "video-platform",
    name: "YouTube",
    icon: "YT",
    targetScale: "50M active users",
    description: "Video upload, transcoding, search, CDN playback, and recommendation fanout.",
    nodes: [
      node("users", "client", "Viewers", -780, -40),
      node("cdn", "cdn", "Global CDN", -560, -160, { cacheHitRate: 0.94 }),
      node("gateway", "api-gateway", "API Gateway", -340, -40),
      node("rate", "rate-limiter", "Abuse Shield", -120, -150),
      node("svc", "service", "Video API", 80, -40, { replicas: 80 }),
      node("redis", "redis", "Metadata Cache", 300, -180),
      node("kafka", "kafka", "Upload Events", 300, 80),
      node("workers", "worker", "Transcoding Fleet", 540, 90, { replicas: 220 }),
      node("storage", "object-storage", "Video Object Store", 760, -80),
      node("search", "search", "Search Index", 540, -250),
      node("postgres", "postgres", "User DB", 520, -40, { replicas: 12 })
    ],
    edges: [
      edge("e1", "users", "cdn", "https", 1400000),
      edge("e2", "users", "gateway", "https", 260000),
      edge("e3", "gateway", "rate", "grpc", 260000),
      edge("e4", "rate", "svc", "grpc", 240000),
      edge("e5", "svc", "redis", "redis", 180000),
      edge("e6", "svc", "kafka", "kafka", 90000),
      edge("e7", "kafka", "workers", "kafka", 90000),
      edge("e8", "workers", "storage", "s3", 60000),
      edge("e9", "svc", "postgres", "sql", 42000),
      edge("e10", "svc", "search", "https", 28000),
      edge("e11", "cdn", "storage", "s3", 90000)
    ]
  },
  {
    id: "streaming-platform",
    name: "Netflix",
    icon: "NF",
    targetScale: "100M subscribers",
    description: "Regional playback APIs, edge delivery, profile services, and async analytics.",
    nodes: [
      node("users", "client", "Subscribers", -760, -60),
      node("cdn", "cdn", "Open Connect CDN", -520, -60, { cacheHitRate: 0.97 }),
      node("gateway", "api-gateway", "Playback Gateway", -280, -40),
      node("svc", "service", "Playback Service", -30, -120, { replicas: 120 }),
      node("profile", "service", "Profile Service", -20, 80, { replicas: 54 }),
      node("redis", "redis", "Session Cache", 220, -210),
      node("kafka", "kafka", "Viewing Events", 230, 70),
      node("workers", "worker", "Recommendation Jobs", 500, 70),
      node("mongo", "mongodb", "Catalog DB", 480, -110),
      node("storage", "object-storage", "Media Origin", 720, -210),
      node("search", "search", "Catalog Search", 730, 40)
    ],
    edges: [
      edge("e1", "users", "cdn", "https", 2100000),
      edge("e2", "users", "gateway", "https", 420000),
      edge("e3", "gateway", "svc", "grpc", 230000),
      edge("e4", "gateway", "profile", "grpc", 100000),
      edge("e5", "svc", "redis", "redis", 180000),
      edge("e6", "svc", "mongo", "tcp", 62000),
      edge("e7", "profile", "kafka", "kafka", 85000),
      edge("e8", "kafka", "workers", "kafka", 85000),
      edge("e9", "cdn", "storage", "s3", 120000),
      edge("e10", "svc", "search", "https", 36000)
    ]
  },
  {
    id: "chat-platform",
    name: "WhatsApp",
    icon: "WA",
    targetScale: "2B users",
    description: "Realtime messaging, presence, fanout queues, media upload, and global routing.",
    nodes: [
      node("users", "client", "Mobile Clients", -740, 0),
      node("gateway", "api-gateway", "Edge Gateway", -500, -120),
      node("ws", "websocket", "WebSocket Fleet", -500, 120, { replicas: 260 }),
      node("rate", "rate-limiter", "Spam Guard", -250, -120),
      node("msg", "service", "Message Service", -40, 50, { replicas: 180 }),
      node("redis", "redis", "Presence Cache", 190, -160),
      node("kafka", "kafka", "Message Log", 230, 90),
      node("worker", "worker", "Fanout Workers", 500, 90, { replicas: 300 }),
      node("postgres", "postgres", "Account DB", 480, -140, { replicas: 16 }),
      node("storage", "object-storage", "Media Store", 740, 10)
    ],
    edges: [
      edge("e1", "users", "gateway", "https", 360000),
      edge("e2", "users", "ws", "tcp", 1300000),
      edge("e3", "gateway", "rate", "grpc", 340000),
      edge("e4", "rate", "msg", "grpc", 320000),
      edge("e5", "ws", "msg", "grpc", 800000),
      edge("e6", "msg", "redis", "redis", 250000),
      edge("e7", "msg", "kafka", "kafka", 520000),
      edge("e8", "kafka", "worker", "kafka", 520000),
      edge("e9", "msg", "postgres", "sql", 78000),
      edge("e10", "worker", "storage", "s3", 45000)
    ]
  },
  {
    id: "payments-platform",
    name: "Stripe",
    icon: "ST",
    targetScale: "global payments",
    description: "Ledger safety, idempotency, fraud checks, async settlement, and audit trails.",
    nodes: [
      node("clients", "client", "Merchants", -720, 0),
      node("gateway", "api-gateway", "Payments API", -470, -20),
      node("rate", "rate-limiter", "Idempotency Layer", -250, -130),
      node("svc", "service", "Payments Service", -30, -20, { replicas: 64 }),
      node("fraud", "service", "Fraud Service", 190, -160, { replicas: 24 }),
      node("redis", "redis", "Idempotency Cache", 190, 90),
      node("postgres", "postgres", "Ledger DB", 460, -20, { replicas: 9 }),
      node("kafka", "kafka", "Settlement Events", 460, 150),
      node("worker", "worker", "Settlement Workers", 700, 150)
    ],
    edges: [
      edge("e1", "clients", "gateway", "https", 180000),
      edge("e2", "gateway", "rate", "grpc", 180000),
      edge("e3", "rate", "svc", "grpc", 165000),
      edge("e4", "svc", "fraud", "grpc", 120000),
      edge("e5", "svc", "redis", "redis", 155000),
      edge("e6", "svc", "postgres", "sql", 52000),
      edge("e7", "svc", "kafka", "kafka", 74000),
      edge("e8", "kafka", "worker", "kafka", 74000)
    ]
  },
  {
    id: "ride-sharing",
    name: "Uber",
    icon: "UB",
    targetScale: "global rides",
    description: "Realtime location, dispatch, pricing, trip state, and event streams.",
    nodes: [
      node("users", "client", "Riders/Drivers", -720, 0),
      node("gateway", "api-gateway", "Mobile Gateway", -470, 0),
      node("ws", "websocket", "Location Stream", -220, 130, { replicas: 90 }),
      node("dispatch", "service", "Dispatch Service", -20, -30, { replicas: 70 }),
      node("pricing", "service", "Pricing Service", 210, -180, { replicas: 28 }),
      node("redis", "redis", "Geo Cache", 210, 80),
      node("kafka", "kafka", "Trip Events", 440, 80),
      node("mongo", "mongodb", "Trip Store", 470, -90),
      node("worker", "worker", "Notification Workers", 700, 80)
    ],
    edges: [
      edge("e1", "users", "gateway", "https", 260000),
      edge("e2", "users", "ws", "tcp", 640000),
      edge("e3", "gateway", "dispatch", "grpc", 220000),
      edge("e4", "ws", "dispatch", "grpc", 440000),
      edge("e5", "dispatch", "pricing", "grpc", 90000),
      edge("e6", "dispatch", "redis", "redis", 260000),
      edge("e7", "dispatch", "mongo", "tcp", 72000),
      edge("e8", "dispatch", "kafka", "kafka", 140000),
      edge("e9", "kafka", "worker", "kafka", 140000)
    ]
  }
];

export const defaultTemplate = architectureTemplates[0];
