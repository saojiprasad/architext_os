"use client";

import { Activity, Bomb, HeartPulse, Pause, Play, Search, Zap } from "lucide-react";
import { architectureTemplates } from "@/lib/templates";
import { paletteItems } from "@/lib/componentCatalog";
import { cn } from "@/lib/cn";
import { useArchitectureStore } from "@/lib/store";
import type { ComponentKind, FailureMode } from "@/types/architecture";

export function NodePalette() {
  const {
    addNode,
    applyTemplate,
    selectedTemplate,
    simulationRunning,
    toggleSimulation,
    trafficMultiplier,
    setTrafficMultiplier,
    triggerChaos,
    healAll
  } = useArchitectureStore();

  const chaosModes: Array<{ label: string; mode: FailureMode }> = [
    { label: "Kill Node", mode: "offline" },
    { label: "Partition", mode: "network-partition" },
    { label: "Degrade", mode: "degraded" }
  ];

  return (
    <aside className="thin-scrollbar flex h-full w-80 shrink-0 flex-col overflow-y-auto border-r border-line bg-panel backdrop-blur-2xl">
      <div className="border-b border-line p-4">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-lg border border-cyan/30 bg-cyan/10 text-cyan shadow-glow">
            <Activity size={20} />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-white">ArchitectOS</h1>
            <p className="text-xs text-slate-400">Interactive system design simulator</p>
          </div>
        </div>

        <div className="mt-4 flex gap-2">
          <button
            onClick={toggleSimulation}
            className="flex flex-1 items-center justify-center gap-2 rounded-md border border-white/10 bg-white/[0.06] px-3 py-2 text-sm text-slate-100 transition hover:border-cyan/40 hover:bg-cyan/10"
          >
            {simulationRunning ? <Pause size={15} /> : <Play size={15} />}
            {simulationRunning ? "Pause" : "Run"}
          </button>
          <button
            onClick={healAll}
            className="grid h-10 w-10 place-items-center rounded-md border border-white/10 bg-white/[0.06] text-mint transition hover:border-mint/40 hover:bg-mint/10"
            title="Heal all services"
          >
            <HeartPulse size={17} />
          </button>
        </div>
      </div>

      <section className="border-b border-line p-4">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-400">Traffic</h2>
          <span className="text-xs text-cyan">{trafficMultiplier.toFixed(1)}x</span>
        </div>
        <input
          aria-label="traffic multiplier"
          type="range"
          min="0.2"
          max="12"
          step="0.2"
          value={trafficMultiplier}
          onChange={(event) => setTrafficMultiplier(Number(event.target.value))}
          className="w-full accent-cyan"
        />
      </section>

      <section className="border-b border-line p-4">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-slate-400">Templates</h2>
          <Search size={14} className="text-slate-500" />
        </div>
        <div className="grid gap-2">
          {architectureTemplates.map((template) => (
            <button
              key={template.id}
              onClick={() => applyTemplate(template)}
              className={cn(
                "rounded-lg border border-white/10 bg-white/[0.04] p-3 text-left transition hover:border-cyan/40 hover:bg-cyan/10",
                selectedTemplate === template.id && "border-cyan/60 bg-cyan/10"
              )}
            >
              <div className="flex items-center gap-3">
                <span className="grid h-8 w-8 place-items-center rounded-md bg-white/10 text-xs font-bold text-white">
                  {template.icon}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-white">{template.name}</p>
                  <p className="truncate text-xs text-slate-400">{template.targetScale}</p>
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section className="border-b border-line p-4">
        <h2 className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-400">Components</h2>
        <div className="grid grid-cols-2 gap-2">
          {paletteItems.map((item) => (
            <button
              key={item.kind}
              draggable
              onDragStart={(event) => {
                event.dataTransfer.setData("application/architectos-kind", item.kind);
                event.dataTransfer.effectAllowed = "move";
              }}
              onClick={() => addNode(item.kind as ComponentKind, { x: 80, y: 80 })}
              className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-2 text-left text-xs text-slate-200 transition hover:border-cyan/40 hover:bg-cyan/10"
              title={item.description}
            >
              {item.label}
            </button>
          ))}
        </div>
      </section>

      <section className="p-4">
        <h2 className="mb-3 text-xs font-semibold uppercase tracking-wide text-slate-400">Chaos Mode</h2>
        <div className="grid gap-2">
          {chaosModes.map((action) => (
            <button
              key={action.mode}
              onClick={() => triggerChaos(action.mode)}
              className="flex items-center gap-2 rounded-md border border-coral/20 bg-coral/10 px-3 py-2 text-sm text-coral transition hover:border-coral/60"
            >
              <Bomb size={15} />
              {action.label}
            </button>
          ))}
          <button
            onClick={() => setTrafficMultiplier(Math.min(12, trafficMultiplier + 2))}
            className="flex items-center gap-2 rounded-md border border-amber/20 bg-amber/10 px-3 py-2 text-sm text-amber transition hover:border-amber/60"
          >
            <Zap size={15} />
            Spike Traffic
          </button>
        </div>
      </section>
    </aside>
  );
}
