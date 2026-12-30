import { useState, useCallback, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { cn } from '../../lib/utils'

const STEPS = [
  { id: 'onboarding', label: 'Onboarding' },
  { id: 'address', label: 'Address sync' },
  { id: 'payment', label: 'Razorpay payment' },
]

const PHONE = {
  owner: { label: 'Owner', color: 'text-accent' },
  tenant: { label: 'Tenant', color: 'text-blue-400' },
}

export default function DwelloDemo() {
  const [visible, setVisible] = useState(false)
  const [replayKey, setReplayKey] = useState(0)
  const [step, setStep] = useState(0)
  const [payment, setPayment] = useState('idle') // 'idle' | 'processing' | 'success'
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
    setStep(0)
    setPayment('idle')
  }, [])

  const next = () => {
    if (step < STEPS.length - 1) setStep((s) => s + 1)
  }

  const pay = () => {
    setPayment('processing')
    const t = setTimeout(() => setPayment('success'), 1500)
    return () => clearTimeout(t)
  }

  return (
    <div ref={containerRef} className="max-w-2xl mx-auto space-y-4">
      <div className="flex items-center justify-between px-1">
        <span className="text-[10px] font-medium tracking-wider text-accent uppercase">
          Simulated demo · sample data
        </span>
        <span className="text-[10px] font-bold text-purple-400 uppercase tracking-wider">
          Prototype
        </span>
        <button
          onClick={replay}
          className="text-[10px] text-muted hover:text-foreground transition-colors underline"
          aria-label="Replay demo"
        >
          Replay
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-4 items-start">
        {['owner', 'tenant'].map((role) => (
          <div
            key={role}
            className="flex flex-col gap-2 w-full"
            style={{ minWidth: 0 }}
          >
            <div className="flex items-center justify-between px-3 py-2 border-b border-slate-700 bg-slate-900">
              <span className="text-[10px] text-muted">{role === 'owner' ? '🏠' : '🏢'}</span>
              <span className={`text-[10px] font-bold ${PHONE[role].color} uppercase tracking-wider`}>
                {PHONE[role].label}
              </span>
              <span className="text-[10px] text-muted">3:14</span>
            </div>

            <div className="px-4 py-3 space-y-3">
              {/* Step progress */}
              <div className="flex gap-1">
                {STEPS.map((s, i) => (
                  <div
                    key={s.id}
                    className={cn(
                      'flex-1 h-1 rounded-full',
                      i < step ? 'bg-accent' : i === step ? 'bg-accent/50' : 'bg-slate-700/40',
                    )}
                  />
                ))}
              </div>
              <p className="text-[10px] font-medium text-foreground text-center">
                {STEPS[step].label}
              </p>

              {/* Step content */}
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                transition={{ duration: reducedMotion ? 0.01 : 0.3, key: replayKey }}
                className="space-y-2"
              >
                {STEPS[step].id === 'onboarding' && (
                  <>
                    <p className="text-xs text-slate-400 text-center leading-relaxed">
                      Welcome to Dwello. Verify your role and complete profile setup.
                    </p>
                    <button
                      onClick={next}
                      disabled={step !== 0}
                      className={cn(
                        'w-full rounded bg-accent text-accent-foreground text-[11px] font-medium py-2',
                        'hover:bg-accent/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors',
                      )}
                    >
                      Continue
                    </button>
                  </>
                )}
                {STEPS[step].id === 'address' && (
                  <>
                    <p className="text-xs text-slate-400 text-center leading-relaxed">
                      Syncing address with municipal records…
                    </p>
                    <div className="h-2 w-full bg-slate-700 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: '100%' }}
                        transition={{ duration: reducedMotion ? 0.01 : 1, key: replayKey }}
                        className="h-2 bg-accent rounded-full"
                      />
                    </div>
                    <button
                      onClick={next}
                      disabled={step !== 1}
                      className={cn(
                        'w-full rounded bg-accent text-accent-foreground text-[11px] font-medium py-2',
                        'hover:bg-accent/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors',
                      )}
                    >
                      Confirm address
                    </button>
                  </>
                )}
                {STEPS[step].id === 'payment' && (
                  <>
                    <p className="text-xs text-slate-400 text-center leading-relaxed">
                      Rent due: ₹4,999 / month (sample amount)
                    </p>
                    <button
                      onClick={pay}
                      disabled={step !== 2 || payment !== 'idle'}
                      className={cn(
                        'w-full rounded bg-slate-700 text-foreground text-[11px] font-medium py-2 flex items-center justify-center gap-2',
                        'hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors',
                      )}
                    >
                      {payment === 'processing' ? (
                        <>
                          <span className="text-[9px]">Processing…</span>
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                            className="h-3 w-3 border-2 border-accent border-t-transparent rounded-full"
                          />
                        </>
                      ) : payment === 'success' ? (
                        'Paid ✓'
                      ) : (
                        'Pay with Razorpay'
                      )}
                    </button>
                    {payment === 'success' && (
                      <p className="text-[10px] text-emerald-400 text-center font-medium">
                        Payment successful (sample)
                      </p>
                    )}
                  </>
                )}
              </motion.div>
            </div>
          </div>
        ))}
      </div>

      <p className="text-[10px] text-slate-500 text-center">
        Switch between Owner and Tenant views. Payment is mocked — no real money is collected.
      </p>
    </div>
  )
}
