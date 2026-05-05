"use client";

import { memo } from "react";
import { Handle, Position, type NodeProps } from "@xyflow/react";
import {
  Activity,
  Archive,
  Cloud,
  Database,
  Gauge,
  Globe2,
  HardDrive,
  Layers3,
  LockKeyhole,
  RadioTower,
  Search,
  Server,
  Shield,
  Shuffle,
  Wifi
} from "lucide-react";
import { cn } from "@/lib/cn";
import type { ArchitectureNode as ArchitectureNodeType, ComponentKind } from "@/types/architecture";

const iconMap: Record<ComponentKind, React.ElementType> = {
  client: Globe2,
  cdn: Cloud,
  "api-gateway": RadioTower,
  "load-balancer": Shuffle,
  service: Server,
  redis: Gauge,
  postgres: Database,
  mongodb: Database,
  kafka: Activity,
  queue: Layers3,
  worker: HardDrive,
  "object-storage": Archive,
  search: Search,
  websocket: Wifi,
  "rate-limiter": Shield
};

export const ArchitectureNode = memo(function ArchitectureNode({
  data,
  selected
}: NodeProps<ArchitectureNodeType>) {
  const Icon = iconMap[data.kind] ?? Server;
  const stress = data.utilization > 1 ? "critical" : data.utilization > 0.78 ? "warn" : "ok";

  return (
    <div
      className={cn(
        "group relative min-w-52 rounded-lg border border-white/10 bg-slate-950/80 p-3 shadow-node backdrop-blur-xl transition-all",
        selected && "border-cyan shadow-glow",
        data.failureMode !== "healthy" && "border-coral/70",
        stress === "warn" && "border-amber/60",
        stress === "critical" && "border-coral shadow-[0_0_36px_rgba(255,107,129,0.28)]"
      )}
    >
      <Handle className="!h-2 !w-2 !border-cyan !bg-cyan" type="target" position={Position.Left} />
      <Handle className="!h-2 !w-2 !border-mint !bg-mint" type="source" position={Position.Right} />

      <div className="flex items-start gap-3">
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-md border border-cyan/25 bg-cyan/10 text-cyan">
          <Icon size={19} />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <h3 className="truncate text-sm font-semibold text-white">{data.label}</h3>
            <span className="rounded-full border border-white/10 px-2 py-0.5 text-[10px] uppercase tracking-wide text-slate-300">
              {data.config.replicas}x
            </span>
          </div>
          <p className="mt-1 line-clamp-2 text-[11px] leading-4 text-slate-400">{data.description}</p>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2 text-[11px]">
        <div className="rounded-md bg-white/[0.04] p-2">
          <span className="block text-slate-500">p50</span>
          <strong className="text-slate-100">{data.config.latencyMs}ms</strong>
        </div>
        <div className="rounded-md bg-white/[0.04] p-2">
          <span className="block text-slate-500">RPS</span>
          <strong className="text-slate-100">{Math.round(data.config.capacityRps / 1000)}k</strong>
        </div>
        <div className="rounded-md bg-white/[0.04] p-2">
          <span className="block text-slate-500">Util</span>
          <strong
            className={cn(
              "text-slate-100",
              stress === "warn" && "text-amber",
              stress === "critical" && "text-coral"
            )}
          >
            {Math.round(data.utilization * 100)}%
          </strong>
        </div>
      </div>

      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
        <div
          className={cn("h-full rounded-full transition-all", stress === "critical" ? "bg-coral" : stress === "warn" ? "bg-amber" : "bg-mint")}
          style={{ width: `${Math.min(100, Math.round(data.utilization * 100))}%` }}
        />
      </div>

      {data.failureMode !== "healthy" && (
        <div className="mt-2 flex items-center gap-1.5 text-[11px] font-medium uppercase text-coral">
          <LockKeyhole size={12} />
          {data.failureMode.replace("-", " ")}
        </div>
      )}
    </div>
  );
});
