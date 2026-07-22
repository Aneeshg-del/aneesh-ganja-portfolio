'use client'

import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react'
import { CornerDownLeft, Sparkles } from 'lucide-react'

export type TerminalChatHandle = { run: (query: string) => void }

type Message = { role: 'user' | 'assistant'; text: string; streaming?: boolean }

const chips = [
  { label: '📊 Execute Uber Metrics Trace', query: 'get_uber_metrics' },
  { label: '🛠️ Inspect Tech Stack', query: 'list_capabilities' },
  { label: '📜 View 72-Point SOP Playbook', query: 'trace_experience' },
  { label: '📅 Schedule Call / Contact', query: 'open_contact_channel' },
]

function respond(query: string): string {
  const q = query.toLowerCase()
  if (q.includes('get_uber_metrics') || q.includes('metric')) {
    return 'Uber Project Sandbox telemetry: +84% processing velocity surge, loop compressed from 30 days to 11 days, 19.02% yield ranking #1 POC globally, and 95.8% SLA compliance across a 72-point governance playbook.'
  }
  if (q.includes('list_capabilities') || q.includes('tech') || q.includes('stack')) {
    return 'Core capabilities: Business Process Re-engineering, Advanced Excel modeling, Jira workflow governance, Jotform automation, SLA design, and cross-border compliance auditing. Operating model tuned for high-velocity program operations.'
  }
  if (q.includes('trace_experience') || q.includes('playbook') || q.includes('sop')) {
    return 'The 72-Point SOP Playbook codifies every checkpoint of the Uber operations loop — intake, validation, escalation, and audit gates — enabling reproducible 95.8% SLA compliance and the fastest POC turnaround recorded globally.'
  }
  if (q.includes('open_contact_channel') || q.includes('contact') || q.includes('call') || q.includes('schedule')) {
    return 'Contact channel open. Aneesh is online in Hyderabad and accepting requests. Route a scheduling ping to aneesh@persona.dev and a synchronous slot will be provisioned within one business cycle.'
  }
  return `Query received: "${query}". Aneesh specializes in program operations and process engineering. Try a tool trigger like get_uber_metrics, list_capabilities, trace_experience, or open_contact_channel.`
}

export const TerminalChat = forwardRef<TerminalChatHandle>(function TerminalChat(_props, ref) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      text: 'Persona online. Ask about metrics, capabilities, or the operating playbook — or fire a tool trigger.',
    },
  ])
  const [input, setInput] = useState('')
  const [busy, setBusy] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)
  const busyRef = useRef(false)

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages])

  function stream(fullText: string) {
    const words = fullText.split(' ')
    let i = 0
    setMessages((m) => [...m, { role: 'assistant', text: '', streaming: true }])
    const id = setInterval(() => {
      i += 1
      setMessages((m) => {
        const next = [...m]
        const last = next[next.length - 1]
        if (last?.streaming) {
          last.text = words.slice(0, i).join(' ')
        }
        return next
      })
      if (i >= words.length) {
        clearInterval(id)
        setMessages((m) => {
          const next = [...m]
          const last = next[next.length - 1]
          if (last) last.streaming = false
          return next
        })
        busyRef.current = false
        setBusy(false)
      }
    }, 45)
  }

  function send(query: string) {
    const trimmed = query.trim()
    if (!trimmed || busyRef.current) return
    busyRef.current = true
    setBusy(true)
    setMessages((m) => [...m, { role: 'user', text: trimmed }])
    setInput('')
    setTimeout(() => stream(respond(trimmed)), 350)
  }

  useImperativeHandle(ref, () => ({ run: (q: string) => send(q) }))

  return (
    <section
      aria-label="Terminal chat assistant"
      className="scanlines relative flex h-[520px] flex-col overflow-hidden rounded-xl border border-border glass glow-cyan"
    >
      <div className="flex items-center gap-2 border-b border-border bg-secondary/60 px-4 py-2.5">
        <Sparkles className="h-4 w-4 text-primary" aria-hidden />
        <span className="text-xs font-semibold text-foreground">Persona Assistant</span>
        <span className="ml-auto flex items-center gap-1.5 text-xs text-accent">
          <span className="pulse-dot inline-block h-2 w-2 rounded-full bg-accent" />
          live
        </span>
      </div>

      <div ref={scrollRef} className="flex-1 space-y-3 overflow-y-auto p-4 text-[13px]">
        {messages.map((m, i) => (
          <div key={i} className={m.role === 'user' ? 'text-right' : 'text-left'}>
            {m.role === 'user' ? (
              <p className="inline-block max-w-[85%] rounded-lg border border-border bg-secondary px-3 py-2 text-left text-secondary-foreground">
                <span className="text-primary">aneesh@persona:~$</span> {m.text}
              </p>
            ) : (
              <p className="inline-block max-w-[90%] rounded-lg border border-primary/20 bg-background/50 px-3 py-2 leading-relaxed text-foreground">
                <span className="mr-1 text-accent">›</span>
                {m.text}
                {m.streaming && <span className="cursor-blink ml-0.5 inline-block h-3.5 w-1.5 translate-y-0.5 bg-primary" />}
              </p>
            )}
          </div>
        ))}
      </div>

      <div className="border-t border-border p-3">
        <div className="mb-2.5 flex flex-wrap gap-1.5">
          {chips.map((chip) => (
            <button
              key={chip.query}
              type="button"
              onClick={() => send(chip.query)}
              disabled={busy}
              className="rounded-full border border-border bg-secondary/60 px-2.5 py-1 text-[11px] text-secondary-foreground transition-colors hover:border-primary/60 hover:text-primary disabled:opacity-50"
            >
              {chip.label}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault()
            send(input)
          }}
          className="flex items-center gap-2 rounded-lg border border-border bg-background/60 px-3 py-2"
        >
          <span className="shrink-0 font-mono text-xs text-primary">$</span>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a command or question…"
            aria-label="Terminal command input"
            className="min-w-0 flex-1 bg-transparent text-[13px] text-foreground outline-none placeholder:text-muted-foreground"
          />
          <button
            type="submit"
            disabled={busy || !input.trim()}
            className="flex shrink-0 items-center gap-1 rounded-md bg-primary px-2.5 py-1 text-xs font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-40"
          >
            <CornerDownLeft className="h-3.5 w-3.5" aria-hidden />
            run
          </button>
        </form>
      </div>
    </section>
  )
})
