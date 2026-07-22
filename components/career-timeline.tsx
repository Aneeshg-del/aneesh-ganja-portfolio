'use client'

import { useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { timeline } from '@/lib/portfolio-data'

export function CareerTimeline() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section aria-labelledby="timeline-heading">
      <div className="mb-4 flex items-baseline justify-between">
        <h2
          id="timeline-heading"
          className="text-sm font-semibold uppercase tracking-widest text-foreground"
        >
          <span className="text-accent">//</span> Career Timeline
        </h2>
        <span className="font-mono text-xs text-muted-foreground">trace_experience()</span>
      </div>

      <div className="overflow-hidden rounded-xl border border-border glass">
        {timeline.map((entry, i) => {
          const isOpen = open === i
          return (
            <div key={entry.company} className="border-b border-border last:border-b-0">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center gap-3 px-4 py-3.5 text-left transition-colors hover:bg-secondary/50"
              >
                <ChevronRight
                  className={`h-4 w-4 shrink-0 text-primary transition-transform ${isOpen ? 'rotate-90' : ''}`}
                  aria-hidden
                />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold text-foreground">
                    {entry.role}
                  </span>
                  <span className="text-xs text-primary">{entry.company}</span>
                </span>
                <span className="hidden shrink-0 text-right text-xs text-muted-foreground sm:block">
                  <span className="block font-mono">{entry.period}</span>
                  <span className="text-accent">{entry.location}</span>
                </span>
              </button>

              <div
                className={`grid transition-all duration-300 ease-out ${
                  isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <div className="px-4 pb-4 pl-11">
                    <p className="text-[13px] leading-relaxed text-muted-foreground text-pretty">
                      {entry.detail}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {entry.badges.map((b) => (
                        <span
                          key={b}
                          className="rounded-md border border-border bg-secondary/60 px-2 py-0.5 text-[11px] text-secondary-foreground"
                        >
                          {b}
                        </span>
                      ))}
                    </div>
                    <p className="mt-3 font-mono text-[11px] text-muted-foreground sm:hidden">
                      {entry.period} · <span className="text-accent">{entry.location}</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
