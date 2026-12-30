import { useState, useCallback, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { cn } from '../../lib/utils'

const CATEGORIES = [
  'Pothole / road',
  'Garbage / waste',
  'Street light',
  'Water supply',
  'Other',
]

const DEPARTMENTS = {
  'Pothole / road': 'Public Works',
  'Garbage / waste': 'Sanitation',
  'Street light': 'Electrical',
  'Water supply': 'Water Board',
  Other: 'Municipal Office',
}

export default function CivicResolveDemo() {
  const [visible, setVisible] = useState(false)
  const [replayKey, setReplayKey] = useState(0)
  const [submitted, setSubmitted] = useState(false)
  const [status, setStatus] = useState(null) // 'pending' | 'routing' | 'resolved'
  const [category, setCategory] = useState(CATEGORIES[0])
  const [title, setTitle] = useState('')
  const containerRef = useRef(null)
  const reducedMotion =
    typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

  useEffect(() => {
    if (!containerRef.current) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setVisible(true)
        })
      },
      { threshold: 0.15 },
    )
    observer.observe(containerRef.current)
    return () => observer.disconnect()
  }, [])

  const replay = useCallback(() => {
    setReplayKey((k) => k + 1)
    setSubmitted(false)
    setStatus(null)
    setTitle('')
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim()) return
    setSubmitted(true)
    setStatus('pending')
    // Simulate classification & routing, then resolution.
    const t1 = setTimeout(() => setStatus('routing'), 700)
    const t2 = setTimeout(() => setStatus('resolved'), 2200)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }

  const statusLabel = { pending: 'Pending', routing: 'Routed to department', resolved: 'Resolved' }
  const statusColor = {
    pending: 'bg-amber-500/10 text-amber-400 border border-amber-500/20',
    routing: 'bg-blue-500/10 text-blue-400 border border-blue-500/20',
    resolved: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20',
  }

  return (
    <div
      ref={containerRef}
      className="browser-frame max-w-sm mx-auto"
      style={{ minHeight: 620 }}
    >
      <div className="browser-title-bar">
        <div className="browser-controls">
          <div className="dot red" />
          <div className="dot yellow" />
          <div className="dot green" />
        </div>
        <div className="browser-title">CivicResolve demo</div>
      </div>
      <div className="browser-address-bar">
        <span className="lock">🔒</span>
        <span className="url">civicresolve.demo/report</span>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
        transition={reducedMotion ? { duration: 0.01 } : { duration: 0.4 }}
        className="px-4 py-4 space-y-4"
      >
        <div className="flex items-center justify-between px-1">
          <span className="text-[10px] font-medium tracking-wider text-accent uppercase">
            Simulated demo · sample data
          </span>
          <span className="text-[10px] font-bold text-rose-400 uppercase tracking-wider">
            In development
          </span>
          <button
            onClick={replay}
            className="text-[10px] text-muted hover:text-foreground transition-colors underline"
            aria-label="Replay demo"
          >
            Replay
          </button>
        </div>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-3">
            <label className="block text-xs font-medium text-muted mb-1.5 uppercase tracking-wider">
              Report title
            </label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Pothole on Main Street near park"
              className="w-full rounded px-3 py-2 text-sm bg-slate-800/50 border-b border-slate-700 focus:border-accent focus:ring-0 outline-none transition-colors"
            />
            <label className="block text-xs font-medium text-muted mb-1.5 uppercase tracking-wider">
              Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded px-3 py-2 text-sm bg-slate-800/50 border-b border-slate-700 focus:border-accent focus:ring-0 outline-none transition-colors"
            >
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <button
              type="submit"
              disabled={!title.trim()}
              className={cn(
                'w-full rounded bg-accent text-accent-foreground text-sm font-medium py-2.5',
                'hover:bg-accent/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors',
              )}
            >
              Submit report
            </button>
          </form>
        ) : (
          <div className="space-y-3">
            <div className="flex items-center justify-between px-1">
              <span className="text-xs font-medium text-foreground">Report</span>
              <span className="text-[10px] text-muted">#{1000 + replayKey}</span>
            </div>
            <div className="bg-slate-800/40 rounded-lg border border-slate-700/50 p-3 space-y-2">
              <div className="text-[10px] text-muted uppercase tracking-wider">Classification</div>
              <div className="text-sm font-medium text-foreground">{category}</div>
              <div className="text-[10px] text-muted uppercase tracking-wider">Routed to</div>
              <div className="text-sm font-medium text-foreground">{DEPARTMENTS[category]}</div>
            </div>
            <div className="flex items-center gap-2 px-1">
              <span className="text-xs font-medium text-muted">Status</span>
              <span
                className={cn('text-[10px] font-bold uppercase px-2 py-0.5 rounded', statusColor[status])}
              >
                {statusLabel[status || 'pending']}
              </span>
            </div>
            {status === 'resolved' && (
              <p className="text-[10px] text-emerald-400 text-center font-medium">
                Issue marked resolved. Thank you for reporting.
              </p>
            )}
          </div>
        )}
      </motion.div>
    </div>
  )
}
