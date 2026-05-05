"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { CircleDollarSign, Gauge, Radio, Siren, Timer, TrendingUp } from "lucide-react";
import { useArchitectureStore } from "@/lib/store";
import { cn } from "@/lib/cn";

export function MetricsPanel() {
  const snapshot = useArchitectureStore((state) => state.snapshot);
  const stats = [
    { label: "Active users", value: compact(snapshot.activeUsers), icon: Radio, tone: "text-cyan" },
    { label: "Throughput", value: `${compact(snapshot.throughput)} rps`, icon: TrendingUp, tone: "text-mint" },
    { label: "p95 latency", value: `${snapshot.p95Latency}ms`, icon: Timer, tone: "text-amber" },
    { label: "Error rate", value: `${(snapshot.errorRate * 100).toFixed(2)}%`, icon: Siren, tone: "text-coral" },
    { label: "Queue lag", value: `${compact(snapshot.queueLag)}`, icon: Gauge, tone: "text-slate-200" },
    { label: "Cost", value: `$${compact(snapshot.infraCost)}/mo`, icon: CircleDollarSign, tone: "text-mint" }
  ];

  return (
    <aside className="thin-scrollbar h-full w-[390px] shrink-0 overflow-y-auto border-l border-line bg-panel p-4 backdrop-blur-2xl">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-base font-semibold text-white">Command Metrics</h2>
          <p className="text-xs text-slate-400">Live simulation telemetry</p>
        </div>
        <span className="rounded-full border border-mint/25 bg-mint/10 px-2 py-1 text-xs text-mint">
          streaming
        </span>
      </div>

      <div className="grid grid-cols-2 gap-2">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="rounded-lg border border-white/10 bg-white/[0.04] p-3">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-xs text-slate-400">{stat.label}</span>
                <Icon size={15} className={cn(stat.tone)} />
              </div>
              <strong className="text-lg text-white">{stat.value}</strong>
            </div>
          );
        })}
      </div>

      <section className="mt-4 rounded-lg border border-white/10 bg-white/[0.04] p-3">
        <h3 className="mb-3 text-sm font-semibold text-white">Latency vs Throughput</h3>
        <div className="h-44">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={snapshot.metrics}>
              <CartesianGrid stroke="rgba(148, 163, 184, 0.12)" vertical={false} />
              <XAxis dataKey="time" stroke="#64748b" tick={{ fontSize: 10 }} />
              <YAxis stroke="#64748b" tick={{ fontSize: 10 }} />
              <Tooltip contentStyle={{ background: "#08111f", border: "1px solid rgba(148,163,184,.18)" }} />
              <Line dot={false} type="monotone" dataKey="latency" stroke="#ffbf47" strokeWidth={2} />
              <Line dot={false} type="monotone" dataKey="throughput" stroke="#5dffbe" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="mt-4 rounded-lg border border-white/10 bg-white/[0.04] p-3">
        <h3 className="mb-3 text-sm font-semibold text-white">Reliability Heat</h3>
        <div className="h-36">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={snapshot.metrics}>
              <defs>
                <linearGradient id="errorGradient" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="5%" stopColor="#ff6b81" stopOpacity={0.55} />
                  <stop offset="95%" stopColor="#ff6b81" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="time" stroke="#64748b" tick={{ fontSize: 10 }} />
              <YAxis stroke="#64748b" tick={{ fontSize: 10 }} />
              <Tooltip contentStyle={{ background: "#08111f", border: "1px solid rgba(148,163,184,.18)" }} />
              <Area type="monotone" dataKey="errors" stroke="#ff6b81" fill="url(#errorGradient)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="mt-4 rounded-lg border border-white/10 bg-white/[0.04] p-3">
        <h3 className="mb-3 text-sm font-semibold text-white">Bottlenecks</h3>
        <div className="space-y-2">
          {(snapshot.bottlenecks.length ? snapshot.bottlenecks : ["No hot spots detected"]).map((item) => (
            <div key={item} className="rounded-md bg-slate-950/60 px-3 py-2 text-sm text-slate-200">
              {item}
            </div>
          ))}
        </div>
      </section>

      <section className="mt-4 rounded-lg border border-white/10 bg-white/[0.04] p-3">
        <h3 className="mb-3 text-sm font-semibold text-white">Scaling Suggestions</h3>
        <div className="space-y-2">
          {snapshot.recommendations.map((item) => (
            <p key={item} className="rounded-md border border-cyan/10 bg-cyan/5 px-3 py-2 text-sm leading-5 text-slate-200">
              {item}
            </p>
          ))}
        </div>
      </section>
    </aside>
  );
}

function compact(value: number) {
  return new Intl.NumberFormat("en", {
    notation: "compact",
    maximumFractionDigits: 1
  }).format(value);
}
