'use client'

import { useRef } from 'react'
import { TelemetryBar } from '@/components/telemetry-bar'
import { SystemStatusCard } from '@/components/system-status-card'
import { WorkGrid } from '@/components/work-grid'
import { CareerTimeline } from '@/components/career-timeline'
import { TerminalChat, type TerminalChatHandle } from '@/components/terminal-chat'

export default function Page() {
  const chatRef = useRef<TerminalChatHandle>(null)

  const handleTool = (tool: string) => {
    chatRef.current?.run(tool)
    document.getElementById('assistant')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  return (
    <div className="min-h-screen">
      <TelemetryBar />

      <main className="mx-auto max-w-6xl px-4 py-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
          <div className="space-y-10">
            <SystemStatusCard onTool={handleTool} />
            <WorkGrid />
            <CareerTimeline />
          </div>

          <aside id="assistant" className="lg:sticky lg:top-20 lg:h-fit">
            <TerminalChat ref={chatRef} />
          </aside>
        </div>

        <footer className="mt-12 border-t border-border pt-6 text-center text-xs text-muted-foreground">
          <span className="text-primary">aneesh@persona</span>:~$ session active ·{' '}
          <span className="text-accent">Gemini 1.5 Flash</span> · Hyderabad · accepting requests
        </footer>
      </main>
    </div>
  )
}
