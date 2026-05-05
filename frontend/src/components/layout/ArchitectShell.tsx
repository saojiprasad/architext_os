"use client";

import { useEffect, useState } from "react";
import { Command, Download, GitCompareArrows, Moon, Network, PanelsTopLeft, Share2 } from "lucide-react";
import { AICopilot } from "@/components/ai/AICopilot";
import { NodePalette } from "@/components/canvas/NodePalette";
import { SystemCanvas } from "@/components/canvas/SystemCanvas";
import { MetricsPanel } from "@/components/dashboard/MetricsPanel";
import { InfrastructureGlobe } from "@/components/three/InfrastructureGlobe";

export function ArchitectShell() {
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setCommandOpen((value) => !value);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <main className="flex h-screen flex-col overflow-hidden">
      <header className="flex h-14 shrink-0 items-center justify-between border-b border-line bg-slate-950/82 px-4 backdrop-blur-2xl">
        <div className="flex items-center gap-2 text-sm text-slate-300">
          <Network size={17} className="text-cyan" />
          <span className="font-medium text-white">System Design Lab</span>
          <span className="hidden text-slate-500 sm:inline">/ production simulator</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setCommandOpen(true)}
            className="hidden items-center gap-2 rounded-md border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-slate-300 transition hover:border-cyan/40 hover:text-white md:flex"
          >
            <Command size={14} />
            Command Palette
            <kbd className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] text-slate-400">Ctrl K</kbd>
          </button>
          <IconButton title="Compare architectures">
            <GitCompareArrows size={16} />
          </IconButton>
          <IconButton title="Export architecture">
            <Download size={16} />
          </IconButton>
          <IconButton title="Share collaboration link">
            <Share2 size={16} />
          </IconButton>
          <IconButton title="Dark mode">
            <Moon size={16} />
          </IconButton>
        </div>
      </header>

      <div className="flex min-h-0 flex-1">
        <NodePalette />
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="grid min-h-0 flex-1 grid-cols-[1fr_390px]">
            <SystemCanvas />
            <div className="flex min-h-0 flex-col">
              <MetricsPanel />
              <div className="border-l border-line bg-panel p-4 backdrop-blur-2xl">
                <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-white">
                  <PanelsTopLeft size={16} className="text-cyan" />
                  3D Infrastructure
                </div>
                <InfrastructureGlobe />
              </div>
            </div>
          </div>
          <AICopilot />
        </div>
      </div>

      {commandOpen && (
        <div className="absolute inset-0 z-50 grid place-items-start bg-slate-950/45 px-4 pt-24 backdrop-blur-sm" onClick={() => setCommandOpen(false)}>
          <div
            className="mx-auto w-full max-w-2xl overflow-hidden rounded-lg border border-white/10 bg-slate-950 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center gap-2 border-b border-line px-4 py-3">
              <Command size={18} className="text-cyan" />
              <input autoFocus className="flex-1 bg-transparent text-sm outline-none" placeholder="Run chaos test, generate Terraform, explain CAP..." />
            </div>
            {["Generate architecture from prompt", "Run DB replication lag chaos test", "Export Kubernetes YAML", "Start interview mode", "Compare against Netflix template"].map((item) => (
              <button key={item} className="block w-full px-4 py-3 text-left text-sm text-slate-200 transition hover:bg-cyan/10">
                {item}
              </button>
            ))}
          </div>
        </div>
      )}
    </main>
  );
}

function IconButton({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <button
      title={title}
      className="grid h-9 w-9 place-items-center rounded-md border border-white/10 bg-white/[0.04] text-slate-300 transition hover:border-cyan/40 hover:text-cyan"
    >
      {children}
    </button>
  );
}
