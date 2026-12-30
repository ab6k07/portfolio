import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

const NODES = [
  { id: 'dorm', label: 'Dorm', x: 110, y: 300 },
  { id: 'library', label: 'Library', x: 60, y: 200 },
  { id: 'lecture', label: 'Lecture Hall', x: 190, y: 200 },
  { id: 'admin', label: 'Admin', x: 130, y: 90 },
  { id: 'cafe', label: 'Cafeteria', x: 210, y: 310 },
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

export default function CollegeCompassPreview() {
  const [start, setStart] = useState('dorm')
  const [dest, setDest] = useState('cafe')
  const intervalRef = useRef(null)

  const route = bfs(start, dest)

  // Looping animation: switch start/destination every 6s so the route redraws
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      const nextStart = dest
      const nextDest =
        NODES.findIndex((n) => n.id === dest) === NODES.length - 1 ? NODES[0].id : NODES[NODES.findIndex((n) => n.id === dest) + 1].id
      setStart(nextStart)
      setDest(nextDest)
    }, 6000)
    return () => clearInterval(intervalRef.current)
  }, [dest])

  return (
    <div className="phone-frame max-w-xs mx-auto" style={{ minHeight: 520 }}>
      <div className="flex items-center justify-between px-3 py-2 border-b border-slate-700 bg-slate-900">
        <span className="text-[10px] text-muted">9:41</span>
        <span className="text-[10px] text-muted">CollegeCompass</span>
      </div>

      <div className="px-4 py-3 space-y-3">
        <div className="flex items-center justify-between px-1">
          <span className="text-[10px] font-medium tracking-wider text-accent uppercase">
            Simulated demo
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 px-1">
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

        <p className="text-[10px] text-slate-400 text-center">
          {start === dest ? 'Pick different buildings.' : `Walking route: ${route.map((id) => { const node = NODES.find((n) => n.id === id); return node ? node.label : id }).join(' → ')}`}
        </p>

        {/* Campus map */}
        <div className="h-44 flex items-center justify-center relative">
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
            {/* Route segments (animated, looping) */}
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
                  style={{ strokeDasharray: '120', strokeDashoffset: '120' }}
                  initial={{ strokeDashoffset: '120' }}
                  animate={{ strokeDashoffset: 0 }}
                  transition={{
                    duration: 0.8,
                    delay: i * 0.3,
                    repeat: Infinity,
                    repeatType: 'mirror',
                  }}
                />
              )
            })}
            {/* Nodes */}
            {NODES.map((n) => {
              const active = route.includes(n.id)
              const isStart = n.id === start
              const isDest = n.id === dest
              return (
                <g key={n.id}>
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r={active ? 7 : 5}
                    fill={isStart ? 'rgb(var(--color-accent))' : isDest ? 'rgb(var(--color-accent))' : active ? 'rgb(var(--color-foreground) / 0.6)' : 'rgb(var(--color-foreground) / 0.3)'}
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
          Route redraws automatically as start/destination change.
        </p>
      </div>
    </div>
  )
}
