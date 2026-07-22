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
  { label: '📊 Execute Uber Metrics Trace', query: 'Execute Uber Metrics Trace' },
  { label: '🛠️ Inspect Tech Stack', query: 'Inspect Tech Stack' },
  { label: '📜 View 72-Point SOP Playbook', query: 'View 72-Point SOP Playbook' },
  { label: '📅 Schedule Call / Contact', query: 'Schedule Call / Contact' },
]

export const TerminalChat = forwardRef<TerminalChatHandle>(function TerminalChat(_props, ref) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      text: 'Persona online. Ask about metrics, capabilities, languages, or the operating playbook — or schedule a call directly on my calendar.',
    },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, loading])

  const sendQuery = async (queryText: string) => {
    const trimmed = queryText.trim()
    if (!trimmed || loading) return

    const userMsg: Message = { role: 'user', text: trimmed }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setLoading(true)

    try {
      // Map existing message history into role/content structure for Gemini backend
      const apiMessages = [...messages, userMsg].map((m) => ({
        role: m.role,
        content: m.text,
      }))

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: apiMessages }),
      })

      const data = await res.json()
      const replyText = data?.content || 'System offline. Unable to parse query response.'

      setMessages((prev) => [...prev, { role: 'assistant', text: replyText }])
    } catch (err) {
      console.error('API connection error:', err)
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', text: 'Terminal error: Unable to connect to LLM core.' },
      ])
    } finally {
      setLoading(false)
    }
  }

  useImperativeHandle(ref, () => ({
    run: (query: string) => {
      sendQuery(query)
    },
  }))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    sendQuery(input)
  }

  return (
    <div className="flex flex-col h-[520px] rounded-xl border border-cyan-500/20 bg-slate-950/80 p-4 font-mono text-xs shadow-2xl backdrop-blur-md">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-cyan-500/20">
        <div className="flex items-center gap-2 text-cyan-400">
          <Sparkles className="w-4 h-4 animate-pulse" />
          <span className="font-semibold tracking-wider">Persona Assistant</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
          <span className="text-[10px] text-emerald-400">live</span>
        </div>
      </div>

      {/* Message Feed */}
      <div className="flex-1 overflow-y-auto my-3 space-y-3 pr-2 scrollbar-thin scrollbar-thumb-slate-800">
        {messages.map((m, idx) => (
          <div
            key={idx}
            className={`p-3 rounded-lg max-w-[85%] ${
              m.role === 'user'
                ? 'ml-auto bg-cyan-950/60 border border-cyan-500/30 text-cyan-100'
                : 'mr-auto bg-slate-900/80 border border-slate-800 text-slate-200'
            }`}
          >
            <div className="text-[10px] text-slate-400 mb-1">
              {m.role === 'user' ? 'aneesh@persona:~$' : '› Gemini 1.5 Flash'}
            </div>
            <div className="whitespace-pre-wrap leading-relaxed">{m.text}</div>
          </div>
        ))}
        {loading && (
          <div className="p-3 rounded-lg max-w-[85%] mr-auto bg-slate-900/80 border border-slate-800 text-cyan-400 animate-pulse">
            Processing telemetry query...
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Quick Action Chips */}
      <div className="flex flex-wrap gap-1.5 mb-3">
        {chips.map((chip, i) => (
          <button
            key={i}
            onClick={() => sendQuery(chip.query)}
            disabled={loading}
            className="px-2.5 py-1 text-[11px] rounded-md border border-cyan-500/20 bg-cyan-950/30 text-cyan-300 hover:bg-cyan-500/20 hover:border-cyan-400 transition-all text-left disabled:opacity-50"
          >
            {chip.label}
          </button>
        ))}
      </div>

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="relative flex items-center">
        <span className="absolute left-3 text-cyan-400 font-bold">$</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a command or question..."
          disabled={loading}
          className="w-full bg-slate-900/90 border border-cyan-500/30 rounded-lg py-2.5 pl-7 pr-10 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all text-xs"
        />
        <button
          type="submit"
          disabled={loading || !input.trim()}
          className="absolute right-2 p-1.5 rounded-md text-cyan-400 hover:text-cyan-200 disabled:opacity-30"
        >
          <CornerDownLeft className="w-4 h-4" />
        </button>
      </form>
    </div>
  )
})
