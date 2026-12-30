import { useState, useEffect, useRef } from 'react'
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

export default function CivicResolvePreview() {
  const [frame, setFrame] = useState(0)
  const [status, setStatus] = useState('draft') // 'draft' | 'pending' | 'routed' | 'resolved'
  const [category, setCategory] = useState(CATEGORIES[0])
  const intervalRef = useRef(null)

  // Looping animation: submit → pending → routed → resolved → draft
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setFrame((f) => f + 1)
      if (status === 'draft') {
        setStatus('pending')
        setCategory(CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)])
      } else if (status === 'pending') {
        setStatus('routed')
      } else if (status === 'routed') {
        setStatus('resolved')
      } else {
        setStatus('draft')
      }
    }, 4000)
    return () => clearInterval(intervalRef.current)
  }, [status])

  const statusLabel = {
    draft: 'Draft',
    pending: 'Pending',
    routed: 'Routed to department',
    resolved: 'Resolved',
  }
  const statusColor = {
    draft: 'bg-slate-500/10 text-slate-400 border border-slate-500/20',
    pending: 'bg-amber-500/10 text-amber-400 border border-amber-500/20',
    routed: 'bg-blue-500/10 text-blue-400 border border-blue-500/20',
    resolved: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20',
  }

  return (
    <div className="phone-frame max-w-xs mx-auto" style={{ minHeight: 520 }}>
      <div className="flex items-center justify-between px-3 py-2 border-b border-slate-700 bg-slate-900">
        <span className="text-[10px] text-muted">9:41</span>
        <span className="text-[10px] text-muted">CivicResolve</span>
      </div>

      <div className="px-4 py-3 space-y-3">
        <div className="flex items-center justify-between px-1">
          <span className="text-[10px] font-medium tracking-wider text-accent uppercase">
            Simulated demo
          </span>
        </div>

        <div className="bg-slate-800/40 rounded-lg border border-slate-700/50 p-3 space-y-2">
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-medium text-foreground">Report</span>
            <span className="text-[10px] text-muted">#{1000 + frame}</span>
          </div>
          <div className="text-[10px] text-muted uppercase tracking-wider">Category</div>
          <div className="text-sm font-medium text-foreground">{category}</div>
          <div className="text-[10px] text-muted uppercase tracking-wider">Routed to</div>
          <div className="text-sm font-medium text-foreground">{DEPARTMENTS[category]}</div>
          <div className="flex items-center gap-2 px-1">
            <span className="text-xs font-medium text-muted">Status</span>
            <span
              className={cn(
                'text-[10px] font-bold uppercase px-2 py-0.5 rounded',
                statusColor[status],
              )}
            >
              {statusLabel[status]}
            </span>
          </div>
        </div>

        <div className="h-24 flex items-center justify-center">
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            className="h-8 w-8 border-2 border-accent border-t-transparent rounded-full"
          />
        </div>

        <p className="text-[10px] text-slate-500 text-center">
          Report cycles through draft → pending → routed → resolved automatically.
        </p>
      </div>
    </div>
  )
}
