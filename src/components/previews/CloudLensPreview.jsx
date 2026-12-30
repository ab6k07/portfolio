import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { cn } from '../../lib/utils'

const PROVIDERS = [
  { key: 'aws', label: 'Amazon Web Services' },
  { key: 'azure', label: 'Microsoft Azure' },
  { key: 'gcp', label: 'Google Cloud Platform' },
]

const FLAG_STYLE = {
  idle: 'bg-amber-500/10 text-amber-400 border border-amber-500/20',
  oversized: 'bg-rose-500/10 text-rose-400 border border-rose-500/20',
  unattached: 'bg-blue-500/10 text-blue-400 border border-blue-500/20',
  stopped: 'bg-slate-500/10 text-slate-400 border border-slate-500/20',
  untagged: 'bg-purple-500/10 text-purple-400 border border-purple-500/20',
}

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

export default function CloudLensPreview() {
  const [providerIndex, setProviderIndex] = useState(0)
  const [highlightedId, setHighlightedId] = useState(null)
  const intervalRef = useRef(null)

  const provider = PROVIDERS[providerIndex]
  const resources = SAMPLE_DATA[provider.key]
  const totalSavings = totalFor(resources)

  // Looping animation: cycle provider every 5s, highlight each resource in sequence
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setProviderIndex((i) => (i + 1) % PROVIDERS.length)
    }, 5000)

    let resourceIdx = 0
    const resInterval = setInterval(() => {
      setHighlightedId(resources[resourceIdx % resources.length].id)
      resourceIdx++
    }, 900)

    return () => {
      clearInterval(intervalRef.current)
      clearInterval(resInterval)
    }
  }, [resources])

  return (
    <div className="browser-frame max-w-sm mx-auto" style={{ minHeight: 420 }}>
      <div className="browser-title-bar">
        <div className="browser-controls">
          <div className="dot red" />
          <div className="dot yellow" />
          <div className="dot green" />
        </div>
        <div className="browser-title">CloudLens</div>
      </div>
      <div className="browser-address-bar">
        <span className="lock">🔒</span>
        <span className="url">cloudlens.demo/scan</span>
      </div>

      <div className="px-4 py-4 space-y-4">
        {/* Simulated demo label */}
        <div className="flex items-center justify-between px-1">
          <span className="text-[10px] font-medium tracking-wider text-accent uppercase">
            Simulated demo
          </span>
        </div>

        {/* Provider chip (cycled by animation) */}
        <div className="flex items-center gap-2 px-1">
          <span className="text-xs font-medium text-muted">Provider</span>
          <span
            className="text-xs font-bold text-accent bg-accent/10 px-2 py-0.5 rounded"
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            {provider.label}
          </span>
        </div>

        {/* Resource list */}
        <div className="space-y-2 max-h-[240px] overflow-y-auto pr-1">
          {resources.map((r) => (
            <motion.div
              key={r.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg bg-slate-800/40 border border-slate-700/50',
                highlightedId === r.id
                  ? 'ring-1 ring-accent bg-slate-800/80'
                  : '',
              )}
            >
              <div className="h-6 w-6 rounded flex items-center justify-center bg-slate-900/60">
                <svg className="h-3 w-3 text-slate-400" viewBox="0 0 24 24" aria-hidden="true">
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

        {/* Total savings banner */}
        <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-accent/10 border border-accent/20 animate-pulse">
          <svg className="h-5 w-5 text-accent" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M12 12l0 7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div>
            <div className="text-xs font-bold text-foreground">Estimated monthly savings</div>
            <div className="text-lg font-bold text-accent">
              ${totalSavings.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}/mo
            </div>
          </div>
        </div>

        <p className="text-[10px] text-slate-500 text-center">
          Sample data — cycles through AWS, Azure and GCP automatically.
        </p>
      </div>
    </div>
  )
}
