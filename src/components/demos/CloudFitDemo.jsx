import { useState, useCallback, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

const WORKLOADS = [
  { key: 'webapp', label: 'Web application' },
  { key: 'database', label: 'Managed database' },
  { key: 'storage', label: 'Object storage' },
  { key: 'k8s', label: 'Kubernetes cluster' },
]

const PROVIDER_KEYS = ['aws', 'azure', 'gcp']
const PROVIDER_LABELS = {
  aws: 'Amazon Web Services',
  azure: 'Microsoft Azure',
  gcp: 'Google Cloud Platform',
}

// Sample attributes (1–10) and base monthly cost — illustrative only, not real quotes.
const ATTRS = {
  aws: { cost: 7, scale: 9, compliance: 8, monthly: 240 },
  azure: { cost: 6, scale: 8, compliance: 9, monthly: 210 },
  gcp: { cost: 8, scale: 7, compliance: 7, monthly: 180 },
}

const SLIDER_LABELS = {
  cost: 'Cost priority',
  scale: 'Scalability priority',
  compliance: 'Compliance priority',
}

export default function CloudFitDemo() {
  const [visible, setVisible] = useState(false)
  const [replayKey, setReplayKey] = useState(0)
  const [weights, setWeights] = useState({ cost: 50, scale: 30, compliance: 20 })
  const [workload, setWorkload] = useState('webapp')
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
    setWeights({ cost: 50, scale: 30, compliance: 20 })
  }, [])

  const totalWeight = weights.cost + weights.scale + weights.compliance || 100
  const ranked = PROVIDER_KEYS.map((key) => {
    const a = ATTRS[key]
    const score = Math.round(
      ((a.cost * weights.cost + a.scale * weights.scale + a.compliance * weights.compliance) /
        10 /
        totalWeight) *
        100,
    )
    return { key, score, monthly: a.monthly }
  }).sort((a, b) => b.score - a.score)

  return (
    <div
      ref={containerRef}
      className="browser-frame max-w-sm mx-auto"
      style={{ minHeight: 600 }}
    >
      <div className="browser-title-bar">
        <div className="browser-controls">
          <div className="dot red" />
          <div className="dot yellow" />
          <div className="dot green" />
        </div>
        <div className="browser-title">CloudFit demo</div>
      </div>
      <div className="browser-address-bar">
        <span className="lock">🔒</span>
        <span className="url">cloudfit.demo/recommend</span>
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
          <button
            onClick={replay}
            className="text-[10px] text-muted hover:text-foreground transition-colors underline"
            aria-label="Replay demo"
          >
            Replay
          </button>
        </div>

        <div className="space-y-3">
          <label className="block text-xs font-medium text-muted mb-1.5 uppercase tracking-wider">
            Workload
          </label>
          <select
            value={workload}
            onChange={(e) => setWorkload(e.target.value)}
            className="w-full rounded px-3 py-2 text-sm bg-slate-800/50 border-b border-slate-700 focus:border-accent focus:ring-0 outline-none transition-colors"
          >
            {WORKLOADS.map((w) => (
              <option key={w.key} value={w.key}>
                {w.label}
              </option>
            ))}
          </select>

          <div className="space-y-2">
            {['cost', 'scale', 'compliance'].map((k) => (
              <div key={k} className="space-y-1.5">
                <div className="flex justify-between text-xs text-muted">
                  <span>{SLIDER_LABELS[k]}</span>
                  <span>{weights[k]}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="10"
                  value={weights[k]}
                  onChange={(e) =>
                    setWeights({ ...weights, [k]: Number(e.target.value) })
                  }
                  className="w-full h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-accent"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          {ranked.map((p, i) => (
            <motion.div
              key={p.key}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reducedMotion ? 0.01 : 0.35,
                delay: i * 0.08,
                key: replayKey,
              }}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-slate-800/40 border border-slate-700/50"
            >
              <div className="text-xs font-bold text-foreground">{i + 1}</div>
              <div className="flex-1 min-w-0">
                <div className="text-xs font-medium text-foreground">
                  {PROVIDER_LABELS[p.key]}
                </div>
                <div className="text-[10px] text-muted">
                  Estimated {workload}
                </div>
              </div>
              <div className="w-24 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${p.score}%` }}
                  transition={{
                    duration: reducedMotion ? 0.01 : 0.5,
                    delay: i * 0.08 + 0.1,
                    key: replayKey,
                  }}
                  className="h-1.5 bg-accent rounded-full"
                />
              </div>
              <div className="text-xs font-bold text-accent">
                ${p.monthly}/mo
              </div>
            </motion.div>
          ))}
        </div>
        <p className="text-[10px] text-slate-500 text-center">
          Ranking updates as you move the sliders. Costs are estimates, not real quotes.
        </p>
      </motion.div>
    </div>
  )
}
