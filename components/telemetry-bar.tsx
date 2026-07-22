'use client'

import { useEffect, useState } from 'react'
import { Activity, Gauge, MapPin } from 'lucide-react'

function useClock() {
  const [time, setTime] = useState('--:--:--')
  useEffect(() => {
    const tick = () =>
      setTime(
        new Date().toLocaleTimeString('en-GB', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }),
      )
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])
  return time
}

export function TelemetryBar() {
  const time = useClock()

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border glass">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-2.5 text-xs sm:text-[13px]">
        <span className="font-semibold text-primary text-glow-cyan">
          Aneesh&apos;s Persona Terminal
          <span className="ml-1 text-muted-foreground">v2.4</span>
        </span>

        <span className="hidden text-border sm:inline">|</span>

        <span className="text-secondary-foreground">
          Lead Process Specialist <span className="text-primary">@Uber</span>
        </span>

        <span className="hidden text-border md:inline">|</span>

        <span className="hidden items-center gap-1.5 text-muted-foreground md:flex">
          <span className="pulse-dot inline-block h-2 w-2 rounded-full bg-accent" />
          online
          <MapPin className="ml-1 h-3.5 w-3.5 text-accent" aria-hidden />
          Hyderabad
          <span className="text-border">·</span>
          accepting requests
        </span>

        <div className="ml-auto flex items-center gap-2">
          <span className="flex items-center gap-1.5 rounded-full border border-border bg-secondary px-2.5 py-1 text-accent glow-emerald">
            <Gauge className="h-3.5 w-3.5" aria-hidden />
            ~84% velocity surge
          </span>
          <span className="hidden items-center gap-1.5 rounded-full border border-border bg-secondary px-2.5 py-1 text-primary glow-cyan sm:flex">
            <Activity className="h-3.5 w-3.5" aria-hidden />
            0.19s TTFT
          </span>
          <span className="hidden font-mono text-muted-foreground lg:inline">{time}</span>
        </div>
      </div>
    </header>
  )
}
