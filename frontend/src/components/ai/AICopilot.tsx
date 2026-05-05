"use client";

import { useMemo, useState } from "react";
import { Bot, CornerDownLeft, Sparkles } from "lucide-react";
import { useArchitectureStore } from "@/lib/store";

export function AICopilot() {
  const [prompt, setPrompt] = useState("How can I improve this architecture for 50M users?");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const { nodes, edges, snapshot } = useArchitectureStore();
  const contextSummary = useMemo(
    () => `${nodes.length} nodes, ${edges.length} links, p95 ${snapshot.p95Latency}ms, errors ${(snapshot.errorRate * 100).toFixed(2)}%`,
    [edges.length, nodes.length, snapshot.errorRate, snapshot.p95Latency]
  );

  async function askCopilot() {
    setLoading(true);
    setAnswer("");

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_AI_URL ?? "http://localhost:8000"}/api/coach`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt,
          architecture: {
            nodes,
            edges,
            metrics: snapshot
          }
        })
      });

      if (!response.ok) throw new Error("AI service unavailable");
      const data = (await response.json()) as { answer: string };
      setAnswer(data.answer);
    } catch {
      setAnswer(
        [
          "Local coach fallback:",
          "Add read-through caching before hot databases, tune queue consumers for lag, and isolate failure domains across regions.",
          "For interview mode, explain tradeoffs around consistency, partition tolerance, write amplification, and backpressure."
        ].join("\n\n")
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="border-t border-line bg-slate-950/72 px-4 py-3 backdrop-blur-xl">
      <div className="mx-auto grid max-w-[1600px] grid-cols-[1fr_420px] gap-4">
        <div className="flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2">
          <Bot size={18} className="text-cyan" />
          <input
            value={prompt}
            onChange={(event) => setPrompt(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") askCopilot();
            }}
            className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
            placeholder="Ask: design Discord for 20M users..."
          />
          <span className="hidden text-xs text-slate-500 xl:block">{contextSummary}</span>
          <button
            onClick={askCopilot}
            disabled={loading}
            className="flex items-center gap-2 rounded-md bg-cyan px-3 py-2 text-sm font-semibold text-slate-950 transition hover:bg-mint disabled:opacity-60"
          >
            <Sparkles size={15} />
            {loading ? "Thinking" : "Ask"}
            <CornerDownLeft size={14} />
          </button>
        </div>

        <div className="max-h-24 overflow-y-auto rounded-lg border border-white/10 bg-white/[0.04] p-3 text-sm leading-5 text-slate-200 thin-scrollbar">
          {answer || "AI architecture coach is ready. Ask for bottlenecks, scaling plans, Terraform, Kubernetes YAML, or interview feedback."}
        </div>
      </div>
    </section>
  );
}
