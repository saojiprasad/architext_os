import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";

@Injectable()
export class AiService {
  constructor(private readonly config: ConfigService) {}

  async coach(body: unknown) {
    const aiUrl = this.config.get<string>("AI_SERVICE_URL", "http://localhost:8000");

    try {
      const response = await fetch(`${aiUrl}/api/coach`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });

      if (!response.ok) throw new Error(`AI service responded with ${response.status}`);
      return response.json();
    } catch {
      return {
        answer:
          "AI service fallback: add cache in front of hot reads, isolate stateful stores, apply backpressure at queues, and document consistency tradeoffs before scaling."
      };
    }
  }

  async generate(body: { prompt: string }) {
    const answer = await this.coach({
      prompt: `Generate an architecture for: ${body.prompt}`
    });

    return {
      ...answer,
      blueprint: {
        nodes: ["client", "cdn", "api-gateway", "service", "redis", "kafka", "worker", "postgres", "object-storage"],
        edges: ["client->cdn", "client->api-gateway", "api-gateway->service", "service->redis", "service->postgres", "service->kafka"]
      }
    };
  }
}
