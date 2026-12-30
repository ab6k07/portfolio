import { useState, useCallback, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { cn } from '../../lib/utils'

const PROVIDERS = [
  { key: 'aws', label: 'Amazon Web Services' },
  { key: 'azure', label: 'Microsoft Azure' },
  { key: 'gcp', label: 'Google Cloud Platform' },
]

// Flag styles — calm, consistent with the portfolio palette. Sample data only.
const FLAG_STYLE = {
  idle: 'bg-amber-500/10 text-amber-400 border border-amber-500/20',
  oversized: 'bg-rose-500/10 text-rose-400 border border-rose-500/20',
  unattached: 'bg-blue-500/10 text-blue-400 border border-blue-500/20',
  stopped: 'bg-slate-500/10 text-slate-400 border border-slate-500/20',
  untagged: 'bg-purple-500/10 text-purple-400 border border-purple-500/20',
}

// Sample resource data per provider. Totals are illustrative, not real billing.
const SAMPLE_DATA = {
  aws: [
    { id: 'i-0a2b3c4d', type: 'EC2 instance', region: 'us-east-1', flag: 'idle', savings: 142 },
    { id: 'vol-0x1y2z', type: 'EBS volume', region: 'us-east-1', flag: 'unattached', savings: 45 },
    { id: 'db-prod-01', type: 'RDS database', region: 'us-east-1', flag: 'oversized', savings: 210 },
    { id: 'sg-unused-01', type: 'Security group', region: 'us-east-1', flag: 'untagged', savings: 0 },
    { id: 'i-0d4e5f6g', type: 'EC2 instance', region: 'eu-west-1', flag: 'stopped', savings: 89 },
    { id: 'eip-0z9y8x', type: 'Elastic IP', region: 'us-east-1', flag: 'idle', savings: 3.6 },
  ],
  azure: [
    { id: 'vm-prod-01', type: 'Virtual Machine', region: 'East US', flag: 'idle', savings: 128 },
    { id: 'disk-data-01', type: 'Managed Disk', region: 'East US', flag: 'unattached', savings: 38 },
    { id: 'sql-prod', type: 'SQL Database', region: 'East US', flag: 'oversized', savings: 195 },
    { id: 'storage-logs', type: 'Storage Account', region: 'West Europe', flag: 'untagged', savings: 0 },
    { id: 'vm-old-01', type: 'Virtual Machine', region: 'East US', flag: 'stopped', savings: 76 },
  ],
  gcp: [
    { id: 'instance-1', type: 'Compute Instance', region: 'us-central1', flag: 'idle', savings: 152 },
    { id: 'disk-1', type: 'Persistent Disk', region: 'us-central1', flag: 'unattached', savings: 52 },
    { id: 'db-primary', type: 'Cloud SQL', region: 'us-central1', flag: 'oversized', savings: 225 },
    { id: 'logs-bucket', type: 'Cloud Storage bucket', region: 'us-central1', flag: 'untagged', savings: 0 },
    { id: 'instance-2', type: 'Compute Instance', region: 'europe-west1', flag: 'stopped', savings: 94 },
  ],
}

const totalFor = (resources) =>
  resources.reduce((sum, r) => sum + r.savings, 0)

export default function CloudLensDemo() {
  const [provider, setProvider] = useState('aws')
  const [phase, setPhase] = useState('idle') // 'idle' | 'scanning' | 'results'
  const [visible, setVisible] = useState(false)
  const containerRef = useRef(null)
  const reducedMotion = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

  // Play only when visible: the entrance animation runs once the demo enters the viewport.
  useEffect(() => {
    if (!containerRef.current) return
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setVisible(true)
        })
      },
      { threshold: 0.15 },
    )
    observer.observe(containerRef.current)
    return () => observer.disconnect()
  }, [])

  const reset = useCallback(() => {
    setPhase('idle')
  }, [])

  const resources = SAMPLE_DATA[provider]
  const totalSavings = totalFor(resources)

  const handleScan = () => {
    if (!visible) return
    setPhase('scanning')
    // Simulate a scan: progress fills, then reveal results.
    setTimeout(() => setPhase('results'), 1800)
  }

  return (
    <div
      ref={containerRef}
      className="browser-frame max-w-sm mx-auto"
      style={{ minHeight: 520 }}
    >
      <div className="browser-title-bar">
        <div className="browser-controls">
          <div className="dot red" />
          <div className="dot yellow" />
          <div className="dot green" />
        </div>
        <div className="browser-title">CloudLens demo</div>
      </div>
      <div className="browser-address-bar">
        <span className="lock">🔒</span>
        <span className="url">cloudlens.demo/scan</span>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
        transition={reducedMotion ? { duration: 0.01 } : { duration: 0.4 }}
        className="px-4 py-4 space-y-4"
      >
        {/* Simulated demo label */}
        <div className="flex items-center justify-between px-1">
          <span className="text-[10px] font-medium tracking-wider text-accent uppercase">
            Simulated demo · sample data
          </span>
          {phase === 'idle' && (
            <button
              onClick={reset}
              className="text-[10px] text-muted hover:text-foreground transition-colors underline"
              aria-label="Replay demo"
            >
              Replay
            </button>
          )}
        </div>

        {/* Provider selector + scan action */}
        <div className="flex flex-col sm:flex-row sm:items-end gap-3">
          <div className="flex-1">
            <label className="block text-xs font-medium text-muted mb-1.5 uppercase tracking-wider">
              Provider
            </label>
            <select
              value={provider}
              onChange={(e) => setProvider(e.target.value)}
              disabled={phase !== 'idle'}
              className="w-full rounded px-3 py-2 text-sm bg-slate-800/50 border-b border-slate-700 focus:border-accent focus:ring-0 outline-none transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {PROVIDERS.map((p) => (
                <option key={p.key} value={p.key}>
                  {p.label}
                </option>
              ))}
            </select>
          </div>
          <button
            onClick={handleScan}
            disabled={phase !== 'idle' || !visible}
            className={cn(
              'rounded bg-accent text-accent-foreground text-sm font-medium py-2.5 px-5 flex items-center justify-center gap-2',
              'hover:bg-accent/90 hover:-translate-y-0.5 transition-all duration-300',
              'disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:-translate-y-0',
            )}
          >
            {phase !== 'idle' ? 'Scanning…' : 'Run scan'}
          </button>
        </div>

        {/* Scan progress */}
        {phase === 'scanning' && (
          <div className="space-y-2">
            <div className="flex justify-between text-xs text-muted mb-1">
              <span>Scanning {provider.toUpperCase()} resources</span>
              <span>0 / {resources.length}</span>
            </div>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '100%' }}
              transition={reducedMotion ? { duration: 0.01 } : { duration: 1.6, ease: 'easeInOut' }}
              className="h-1.5 rounded-full bg-slate-700 overflow-hidden"
            >
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={reducedMotion ? { duration: 0.01 } : { duration: 1.6, ease: 'easeInOut', delay: 0.1 }}
                className="h-1.5 rounded-full bg-accent"
              />
            </motion.div>
            <p className="text-xs text-slate-400">Normalizing resource types and estimating waste…</p>
          </div>
        )}

        {/* Results */}
        {phase === 'results' && (
          <div className="space-y-3 max-h-[300px] overflow-y-auto pr-1">
            {resources.map((r, i) => (
              <motion.div
                key={r.id}
                initial={{ opacity: 0, y: 10, x: -10 }}
                animate={{ opacity: 1, y: 0, x: 0 }}
                transition={{
                  duration: reducedMotion ? 0.01 : 0.35,
                  delay: i * 0.12,
                }}
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-slate-800/40 border border-slate-700/50"
              >
                <div className="h-7 w-7 rounded flex items-center justify-center bg-slate-900/60">
                  <svg className="h-3.5 w-3.5 text-slate-400" viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="3" fill="none" stroke="currentColor" strokeWidth="1" />
                    <path d="M9 9h6v6H9z" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-medium text-foreground truncate">{r.id}</div>
                  <div className="text-[10px] text-muted truncate">{r.type} · {r.region}</div>
                </div>
                <span
                  className={cn('text-[10px] font-bold uppercase px-2 py-0.5 rounded', FLAG_STYLE[r.flag])}
                >
                  {r.flag.charAt(0).toUpperCase() + r.flag.slice(1)}
                </span>
                <span className="text-xs font-medium text-foreground">
                  {r.savings > 0 ? `$${r.savings}/mo` : '—'}
                </span>
              </motion.div>
            ))}
          </div>
        )}

        {/* Total savings banner */}
        {phase === 'results' && totalSavings > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reducedMotion ? 0.01 : 0.4, delay: resources.length * 0.12 + 0.2 }}
            className="flex items-center gap-3 px-4 py-3 rounded-lg bg-accent/10 border border-accent/20"
          >
            <svg className="h-5 w-5 text-accent" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M12 12l0 7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <div>
              <div className="text-xs font-bold text-foreground">Estimated monthly savings</div>
              <div className="text-lg font-bold text-accent">${totalSavings.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}/mo</div>
            </div>
          </motion.div>
        )}

        {phase === 'idle' && (
          <p className="text-xs text-slate-500 text-center">
            Select a provider and run a scan to see flagged resources.
          </p>
        )}
      </motion.div>
    </div>
  )
}
