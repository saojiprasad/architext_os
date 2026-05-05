import { Injectable } from "@nestjs/common";

@Injectable()
export class TemplatesService {
  list() {
    return [
      {
        id: "youtube",
        name: "YouTube",
        scale: "50M active users",
        concepts: ["CDN", "transcoding", "object storage", "search", "event streams"]
      },
      {
        id: "netflix",
        name: "Netflix",
        scale: "100M subscribers",
        concepts: ["edge delivery", "regional failover", "catalog search", "recommendations"]
      },
      {
        id: "whatsapp",
        name: "WhatsApp",
        scale: "2B users",
        concepts: ["WebSockets", "presence", "fanout", "eventual consistency"]
      },
      {
        id: "uber",
        name: "Uber",
        scale: "global rides",
        concepts: ["geo-indexing", "dispatch", "dynamic pricing", "realtime location"]
      },
      {
        id: "stripe",
        name: "Stripe",
        scale: "global payments",
        concepts: ["idempotency", "ledger consistency", "fraud checks", "settlement"]
      },
      {
        id: "discord",
        name: "Discord",
        scale: "low latency communities",
        concepts: ["gateway shards", "voice regions", "message fanout", "presence"]
      },
      {
        id: "spotify",
        name: "Spotify",
        scale: "global streaming",
        concepts: ["recommendations", "playlist graph", "CDN", "event analytics"]
      },
      {
        id: "amazon",
        name: "Amazon",
        scale: "marketplace scale",
        concepts: ["CQRS", "inventory consistency", "search", "checkout reliability"]
      },
      {
        id: "tiktok",
        name: "TikTok",
        scale: "massive feed ranking",
        concepts: ["video ingestion", "recommendation graph", "CDN", "stream processing"]
      }
    ];
  }
}
