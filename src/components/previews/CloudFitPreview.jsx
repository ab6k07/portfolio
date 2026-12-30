import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

const PROVIDERS = [
  { key: 'aws', label: 'Amazon Web Services' },
  { key: 'azure', label: 'Microsoft Azure' },
  { key: 'gcp', label: 'Google Cloud Platform' },
]

const SLIDERS = [
  { key: 'cost', label: 'Cost' },
  { key: 'scale', label: 'Scalability' },
  { key: 'compliance', label: 'Compliance' },
]

// Base attributes per provider (1–10 scale) — sample data only
const ATTRS = {
  aws: { cost: 7, scale: 9, compliance: 8, monthly: 240 },
  azure: { cost: 6, scale: 8, compliance: 9, monthly: 210 },
  gcp: { cost: 8, scale: 7, compliance: 7, monthly: 180 },
}

export default function CloudFitPreview() {
  const [sliderValues, setSliderValues] = useState({ cost: 50, scale: 30, compliance: 20 })
  const [frame, setFrame] = useState(0)
  const intervalRef = useRef(null)

  // Looping animation: nudge slider values every 2.5s so rankings shift
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setFrame((f) => f + 1)
      setSliderValues({
        cost: 50 + Math.round(20 * Math.sin(frame * 0.5)),
        scale: 30 + Math.round(20 * Math.cos(frame * 0.5)),
        compliance: 20 + Math.round(15 * Math.sin(frame * 0.3)),
      })
    }, 2500)
    return () => clearInterval(intervalRef.current)
  }, [frame])

  const totalWeight = sliderValues.cost + sliderValues.scale + sliderValues.compliance || 100
  const ranked = PROVIDERS.map((p) => {
    const a = ATTRS[p.key]
    const score = Math.round(
      ((a.cost * sliderValues.cost + a.scale * sliderValues.scale + a.compliance * sliderValues.compliance) /
        10 /
        totalWeight) *
        100,
    )
    return { key: p.key, score, monthly: a.monthly }
  }).sort((a, b) => b.score - a.score)

  return (
    <div className="browser-frame max-w-sm mx-auto" style={{ minHeight: 460 }}>
      <div className="browser-title-bar">
        <div className="browser-controls">
          <div className="dot red" />
          <div className="dot yellow" />
          <div className="dot green" />
        </div>
        <div className="browser-title">CloudFit</div>
      </div>
      <div className="browser-address-bar">
        <span className="lock">🔒</span>
        <span className="url">cloudfit.demo/recommend</span>
      </div>

      <div className="px-4 py-4 space-y-4">
        <div className="flex items-center justify-between px-1">
          <span className="text-[10px] font-medium tracking-wider text-accent uppercase">
            Simulated demo
          </span>
        </div>

        <div className="space-y-3">
          {SLIDERS.map((s) => (
            <div key={s.key} className="space-y-1.5 px-1">
              <div className="flex justify-between text-xs text-muted">
                <span>{s.label} priority</span>
                <span>{sliderValues[s.key]}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                step="10"
                value={sliderValues[s.key]}
                readOnly
                className="w-full h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-accent"
              />
            </div>
          ))}
        </div>

        <div className="space-y-2">
          {ranked.map((p, i) => (
            <motion.div
              key={p.key}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-slate-800/40 border border-slate-700/50"
            >
              <div className="text-xs font-bold text-foreground">{i + 1}</div>
              <div className="flex-1 min-w-0">
                <div className="text-xs font-medium text-foreground">{PROVIDERS.find((x) => x.key === p.key).label}</div>
                <div className="text-[10px] text-muted">Estimated monthly cost</div>
              </div>
              <div className="w-20 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${p.score}%` }}
                  transition={{ duration: 0.4 }}
                  className="h-1.5 bg-accent rounded-full"
                />
              </div>
              <div className="text-xs font-bold text-accent">${p.monthly}/mo</div>
            </motion.div>
          ))}
        </div>

        <p className="text-[10px] text-slate-500 text-center">
          Sliders and rankings shift automatically. Costs are estimates, not real quotes.
        </p>
      </div>
    </div>
  )
}
