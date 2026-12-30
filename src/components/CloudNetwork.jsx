import { useEffect, useState, useRef } from 'react'

// Lightweight reduced-motion hook without an extra dependency.
function useReducedMotion() {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(mq.matches)
    const handler = () => setReduced(mq.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])
  return reduced
}

// Soft, premium cloud SVG symbol (inline, theme-aware via fill).
const CLOUD = (
  <symbol id="cloud" viewBox="0 0 24 24">
    <path
      d="M2 12.5a2.5 2.5 0 0 1 2.27-2.5h2.4a4.5 4.5 0 0 1 4.33 3.97l.07.04a1 1 0 0 0 .86 0l.07-.04A4.5 4.5 0 0 1 16.5 10a3.5 3.5 0 0 1 2.42-1h2a2.5 2.5 0 1 1 0 5H6a2.5 2.5 0 0 1-4 0z"
      fill="currentColor"
    />
  </symbol>
)

const CLOUDS = 8

export default function CloudNetwork() {
  const reduced = useReducedMotion()
  const ref = useRef(null)
  const [mouse, setMouse] = useState({ x: 0, y: 0 })

  useEffect(() => {
    if (!ref.current) return
    const svg = ref.current
    const onMove = (e) => {
      const rect = svg.getBoundingClientRect()
      setMouse({ x: e.clientX - rect.left, y: e.clientY - rect.top })
    }
    svg.addEventListener('mousemove', onMove)
    return () => svg.removeEventListener('mousemove', onMove)
  }, [])

  // Deterministic cloud positions so layout is stable across renders.
  const positions = []
  for (let i = 0; i < CLOUDS; i += 1) {
    const t = (i / CLOUDS) * Math.PI * 2
    positions.push({
      id: i,
      cx: 12 + Math.cos(t) * 10.5,
      cy: 12 + Math.sin(t) * 6.5,
      r: 1.6 + (i % 3) * 0.6,
      delay: i * 0.15,
    })
  }

  // Subtle drift offset per cloud (respects reduced motion).
  const drift = positions.map((p, i) => {
    const phase = (i / CLOUDS) * Math.PI * 2
    return reduced ? 0 : Math.sin(Date.now() / 3000 + phase) * 0.5
  })

  return (
    <div
      className="absolute inset-0 -z-10 overflow-hidden pointer-events-none"
      aria-hidden="true"
    >
      <svg
        ref={ref}
        className="absolute inset-0 w-full h-full"
        viewBox="0 0 24 24"
        preserveAspectRatio="none"
      >
        <defs>{CLOUD}</defs>
        {/* Connection lines: each cloud linked to its two neighbors. */}
        {positions.map((p, i) => {
          const next = positions[(i + 1) % CLOUDS]
          const dx = next.cx - p.cx
          const dy = next.cy - p.cy
          return (
            <line
              key={`line-${i}`}
              x1={p.cx}
              y1={p.cy}
              x2={next.cx}
              y2={next.cy}
              stroke="currentColor"
              strokeOpacity={0.14}
              strokeWidth="1"
              className="transition-opacity duration-300"
            />
          )
        })}
        {/* Cloud nodes. */}
        {positions.map((p, i) => {
          const d = reduced
            ? 0
            : Math.hypot(mouse.x / 24 - p.cx, mouse.y / 24 - p.cy)
          const glow = d < 2 ? 1 : 0
          return (
            <use
              key={`cloud-${i}`}
              href="#cloud"
              x={p.cx - p.r}
              y={p.cy - p.r}
              width={p.r * 2}
              height={p.r * 2}
              fill={p.r * 2}
              style={{
                opacity: 0.55 + glow * 0.35,
                transform: `translate(${drift[i]}px, ${drift[i] * 0.6}px)`,
                transition: reduced ? 'none' : 'transform 0.4s ease, opacity 0.3s ease',
              }}
            />
          )
        })}
      </svg>
      <div className="absolute inset-0 bg-gradient-to-t from-background/70 to-transparent pointer-events-none" />
    </div>
  )
}
