import { useState, useCallback, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { cn } from '../../lib/utils'

const NODES = [
  { id: 'admin', label: 'Admin', x: 150, y: 60 },
  { id: 'library', label: 'Library', x: 80, y: 160 },
  { id: 'lecture', label: 'Lecture Hall', x: 220, y: 160 },
  { id: 'dorm', label: 'Dorm', x: 100, y: 280 },
  { id: 'cafe', label: 'Cafeteria', x: 220, y: 280 },
]

const EDGES = [
  { a: 'admin', b: 'library' },
  { a: 'admin', b: 'lecture' },
  { a: 'library', b: 'lecture' },
  { a: 'library', b: 'dorm' },
  { a: 'lecture', b: 'cafe' },
  { a: 'dorm', b: 'cafe' },
]

const ADJ = {
  admin: ['library', 'lecture'],
  library: ['admin', 'lecture', 'dorm'],
  lecture: ['admin', 'library', 'cafe'],
  dorm: ['library', 'cafe'],
  cafe: ['lecture', 'dorm'],
}

const bfs = (start, end) => {
  if (start === end) return [start]
  const queue = [[start]]
  const visited = new Set([start])
  while (queue.length) {
    const path = queue.shift()
    const last = path[path.length - 1]
    for (const nb of ADJ[last]) {
      if (visited.has(nb)) continue
      const next = [...path, nb]
      if (nb === end) return next
      visited.add(nb)
      queue.push(next)
    }
  }
  return [start]
}

const edgeKey = (a, b) => (a < b ? `${a}-${b}` : `${b}-${a}`)

export default function CollegeCompassDemo() {
  const [visible, setVisible] = useState(false)
  const [replayKey, setReplayKey] = useState(0)
  const [start, setStart] = useState('dorm')
  const [dest, setDest] = useState('cafe')
  const [route, setRoute] = useState([])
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
    setRoute([])
  }, [])

  useEffect(() => {
    if (!visible) return
    setRoute(bfs(start, dest))
  }, [visible, start, dest])

  return (
    <div
      ref={containerRef}
      className="phone-frame max-w-xs mx-auto"
      style={{ minHeight: 560 }}
    >
      <div className="flex items-center justify-between px-3 py-2 border-b border-slate-700 bg-slate-900">
        <span className="text-[10px] text-muted">9:41</span>
        <span className="text-[10px] text-muted">CollegeCompass</span>
      </div>

      <div className="px-4 py-3 space-y-3">
        <div className="flex items-center justify-between px-1">
          <span className="text-[10px] font-medium tracking-wider text-accent uppercase">
            Simulated demo · sample data
          </span>
          <button
            onClick={replay}
            className="text-[10px] text-muted hover:text-foreground transition-colors underline"
            aria-label="Replay demo"
          >
            Replay
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <select
            value={start}
            onChange={(e) => setStart(e.target.value)}
            className="rounded px-2 py-1.5 text-[11px] bg-slate-800/50 border-b border-slate-700 focus:border-accent outline-none"
          >
            {NODES.map((n) => (
              <option key={n.id} value={n.id}>
                {n.label}
              </option>
            ))}
          </select>
          <select
            value={dest}
            onChange={(e) => setDest(e.target.value)}
            className="rounded px-2 py-1.5 text-[11px] bg-slate-800/50 border-b border-slate-700 focus:border-accent outline-none"
          >
            {NODES.map((n) => (
              <option key={n.id} value={n.id}>
                {n.label}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={() => setRoute(visible ? bfs(start, dest) : [])}
          disabled={start === dest}
          className={cn(
            'w-full rounded bg-accent text-accent-foreground text-[11px] font-medium py-2',
            'hover:bg-accent/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors',
          )}
        >
          {start === dest ? 'Pick different buildings' : 'Draw walking route'}
        </button>

        {/* Campus map */}
        <div className="h-48 flex items-center justify-center relative">
          <svg
            className="w-full h-full"
            viewBox="0 0 300 400"
            aria-label="Simplified campus map"
          >
            {/* All walking paths (faint) */}
            {EDGES.map((e) => {
              const na = NODES.find((n) => n.id === e.a)
              const nb = NODES.find((n) => n.id === e.b)
              return (
                <line
                  key={edgeKey(e.a, e.b)}
                  x1={na.x}
                  y1={na.y}
                  x2={nb.x}
                  y2={nb.y}
                  stroke="rgb(var(--color-muted) / 0.3)"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              )
            })}
            {/* Route segments (animated) */}
            {route.slice(0, -1).map((id, i) => {
              const next = route[i + 1]
              const na = NODES.find((n) => n.id === id)
              const nb = NODES.find((n) => n.id === next)
              const k = edgeKey(id, next)
              return (
                <motion.line
                  key={k}
                  x1={na.x}
                  y1={na.y}
                  x2={nb.x}
                  y2={nb.y}
                  stroke="rgb(var(--color-accent))"
                  strokeWidth="3"
                  strokeLinecap="round"
                  style={{
                    strokeDasharray: '120',
                    strokeDashoffset: '120',
                  }}
                  initial={{ strokeDashoffset: '120' }}
                  animate={{
                    strokeDashoffset: 0,
                  }}
                  transition={{
                    duration: reducedMotion ? 0.01 : 0.6,
                    delay: i * 0.25,
                    key: replayKey,
                  }}
                />
              )
            })}
            {/* Nodes */}
            {NODES.map((n) => {
              const active = route.includes(n.id)
              return (
                <g key={n.id} cursor="pointer">
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r={active ? 7 : 5}
                    fill={active ? 'rgb(var(--color-accent))' : 'rgb(var(--color-foreground) / 0.6)'}
                  />
                  <text
                    x={n.x}
                    y={n.y - (active ? 9 : 7)}
                    textAnchor="middle"
                    fontSize="10"
                    fill="rgb(var(--color-foreground))"
                    fontWeight="600"
                  >
                    {n.label}
                  </text>
                </g>
              )
            })}
          </svg>
        </div>

        <p className="text-[10px] text-slate-500 text-center">
          {start === dest
            ? 'Select two different buildings.'
            : route.length
              ? `Walking route: ${route
                  .map((id) => {
                    const node = NODES.find((n) => n.id === id)
                    return node ? node.label : id
                  })
                  .join(' → ')}`
              : 'Tap “Draw walking route” to see the path.'}
        </p>
      </div>
    </div>
  )
}
