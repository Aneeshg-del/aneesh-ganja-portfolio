'use client'

import { ArrowUpRight } from 'lucide-react'
import { caseStudies, type CaseStudy } from '@/lib/portfolio-data'

function Card({ study }: { study: CaseStudy }) {
  const isCyan = study.accent === 'cyan'
  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-xl border border-border glass p-5 transition-all duration-300 hover:-translate-y-1 ${
        isCyan ? 'hover:glow-cyan' : 'hover:glow-emerald'
      }`}
    >
      <div className="flex items-center justify-between">
        <span
          className={`font-mono text-xs tracking-widest ${isCyan ? 'text-primary' : 'text-accent'}`}
        >
          {study.code}
        </span>
        <ArrowUpRight
          className={`h-4 w-4 text-muted-foreground transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${
            isCyan ? 'group-hover:text-primary' : 'group-hover:text-accent'
          }`}
          aria-hidden
        />
      </div>

      <h3 className="mt-3 text-lg font-semibold text-foreground text-balance">{study.title}</h3>
      <p className={`text-xs ${isCyan ? 'text-primary' : 'text-accent'}`}>{study.org}</p>

      <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground text-pretty">
        {study.summary}
      </p>

      <dl className="mt-4 grid grid-cols-2 gap-2">
        {study.metrics.map((m) => (
          <div key={m.label} className="rounded-lg border border-border bg-background/50 p-2.5">
            <dt className="text-[10px] uppercase leading-tight tracking-wide text-muted-foreground">
              {m.label}
            </dt>
            <dd
              className={`mt-1 font-mono text-base font-semibold ${
                isCyan ? 'text-primary text-glow-cyan' : 'text-accent text-glow-emerald'
              }`}
            >
              {m.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {study.badges.map((b) => (
          <span
            key={b}
            className="rounded-md border border-border bg-secondary/60 px-2 py-0.5 text-[11px] text-secondary-foreground"
          >
            {b}
          </span>
        ))}
      </div>
    </article>
  )
}

export function WorkGrid() {
  return (
    <section aria-labelledby="work-heading">
      <div className="mb-4 flex items-baseline justify-between">
        <h2 id="work-heading" className="text-sm font-semibold uppercase tracking-widest text-foreground">
          <span className="text-accent">//</span> Selected Work &amp; Case Studies
        </h2>
        <span className="font-mono text-xs text-muted-foreground">03 entries</span>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {caseStudies.map((study) => (
          <Card key={study.id} study={study} />
        ))}
      </div>
    </section>
  )
}
