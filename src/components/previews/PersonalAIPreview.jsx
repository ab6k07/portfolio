import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { cn } from '../../lib/utils'

const MESSAGES = [
  { from: 'assistant', text: "Hi! I'm your local AI assistant. How can I help?" },
  { from: 'user', text: 'Summarize my unread emails from yesterday.' },
  { from: 'assistant', text: "You have 3 unread emails: a project update from Sarah, a meeting invite from the team, and a newsletter." },
  { from: 'user', text: 'Schedule a call with Sarah for tomorrow at 2pm.' },
  { from: 'assistant', text: "I've checked your calendar — you're free tomorrow at 2pm. Shall I send the invite?" },
  { from: 'user', text: 'Yes, please go ahead.' },
  { from: 'assistant', text: 'Invite sent to Sarah for tomorrow at 2pm. All done!' },
]

export default function PersonalAIPreview() {
  const [visibleCount, setVisibleCount] = useState(1)
  const intervalRef = useRef(null)

  // Looping animation: reveal messages one by one, then reset
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setVisibleCount((c) => (c >= MESSAGES.length ? 1 : c + 1))
    }, 2200)
    return () => clearInterval(intervalRef.current)
  }, [])

  return (
    <div className="phone-frame max-w-xs mx-auto" style={{ minHeight: 560 }}>
      <div className="flex items-center justify-between px-3 py-2 border-b border-slate-700 bg-slate-900">
        <span className="text-[10px] text-muted">9:41</span>
        <span className="text-[10px] text-muted">Personal AI</span>
      </div>

      <div className="px-4 py-3 space-y-3">
        <div className="flex items-center justify-between px-1">
          <span className="text-[10px] font-medium tracking-wider text-accent uppercase">
            Simulated demo
          </span>
        </div>

        {/* Chat messages */}
        <div className="flex-1 overflow-y-auto pr-1 space-y-3">
          {MESSAGES.slice(0, visibleCount).map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className={cn(
                'max-w-[80%] rounded-lg px-3 py-2 text-xs',
                m.from === 'user'
                  ? 'ml-auto bg-accent text-accent-foreground rounded-tr-none'
                  : 'mr-auto bg-slate-800 text-slate-200 rounded-tl-none',
              )}
            >
              <p className="leading-relaxed">{m.text}</p>
              <span className="text-[9px] text-slate-500 mt-1 block">{m.from === 'user' ? 'You' : 'AI'}</span>
            </motion.div>
          ))}
          {visibleCount < MESSAGES.length && (
            <div className="flex items-center gap-1 mr-auto bg-slate-800 text-slate-200 rounded-tl-none px-3 py-2 text-xs">
              <span>AI typing…</span>
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 0.8, repeat: Infinity, ease: 'easeInOut' }}
                className="h-1 w-1 bg-slate-400 rounded-full"
              />
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 0.8, delay: 0.2, repeat: Infinity, ease: 'easeInOut' }}
                className="h-1 w-1 bg-slate-400 rounded-full"
              />
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 0.8, delay: 0.4, repeat: Infinity, ease: 'easeInOut' }}
                className="h-1 w-1 bg-slate-400 rounded-full"
              />
            </div>
          )}
        </div>

        <p className="text-[10px] text-slate-500 text-center">
          Messages appear automatically. Runs entirely on-device (sample data).
        </p>
      </div>
    </div>
  )
}
