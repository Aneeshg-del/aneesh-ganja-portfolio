'use client'

import { Cpu, Terminal } from 'lucide-react'
import { systemLog, tools } from '@/lib/portfolio-data'

export function SystemStatusCard({ onTool }: { onTool?: (tool: string) => void }) {
  return (
    <section aria-label="System status" className="scanlines relative overflow-hidden rounded-xl border border-border glass glow-cyan">
      {/* terminal chrome */}
      <div className="flex items-center gap-2 border-b border-border bg-secondary/60 px-4 py-2.5">
        <span className="h-3 w-3 rounded-full bg-destructive/80" />
        <span className="h-3 w-3 rounded-full bg-accent/80" />
        <span className="h-3 w-3 rounded-full bg-primary/80" />
        <span className="ml-2 flex items-center gap-1.5 text-xs text-muted-foreground">
          <Terminal className="h-3.5 w-3.5" aria-hidden />
          aneesh@persona: ~/system/status
        </span>
        <span className="ml-auto flex items-center gap-1.5 text-xs text-primary">
          <Cpu className="h-3.5 w-3.5" aria-hidden />
          Gemini 1.5 Flash
        </span>
      </div>

      <div className="grid gap-6 p-5 md:grid-cols-[1.4fr_1fr] md:p-6">
        <div>
          <h1 className="text-balance text-2xl font-semibold text-foreground sm:text-3xl">
            <span className="text-primary text-glow-cyan">Aneesh Ganja</span>
            <span className="mt-1 block text-base font-normal text-muted-foreground sm:text-lg">
              Lead Process Specialist — Program Operations &amp; Developer Tooling
            </span>
          </h1>

          <div className="mt-5 space-y-1.5 rounded-lg border border-border bg-background/50 p-4 text-[13px] leading-relaxed">
            {systemLog.map((line) => (
              <p key={line.tag} className="flex gap-2">
                <span className="shrink-0 font-semibold text-accent">[{line.tag}]</span>
                <span className="text-secondary-foreground">{line.text}</span>
              </p>
            ))}
            <p className="flex gap-2 pt-1 text-primary">
              <span className="shrink-0">aneesh@persona:~$</span>
              <span className="cursor-blink inline-block h-4 w-2 translate-y-0.5 bg-primary" />
            </p>
          </div>
        </div>

        <div>
          <p className="mb-2 text-xs uppercase tracking-widest text-muted-foreground">
            Active tool triggers
          </p>
          <div className="flex flex-col gap-2">
            {tools.map((tool) => (
              <button
                key={tool}
                type="button"
                onClick={() => onTool?.(tool)}
                className="group flex items-center justify-between rounded-lg border border-border bg-secondary/50 px-3 py-2.5 text-left text-[13px] text-secondary-foreground transition-colors hover:border-primary/60 hover:bg-secondary hover:text-primary"
              >
                <span>
                  <span className="text-accent">$</span> {tool}
                </span>
                <span className="text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:text-primary">
                  →
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
