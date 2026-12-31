import { useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ExternalLink, Code2 } from 'lucide-react'
import { cn } from '../lib/utils'

export default function CaseStudy({ project, onClose }) {
  const dialogRef = useRef(null)
  const previousFocus = useRef(null)

  const close = useCallback(() => {
    if (previousFocus.current) previousFocus.current.focus()
    onClose()
  }, [onClose])

  useEffect(() => {
    previousFocus.current = document.activeElement
    dialogRef.current?.focus({ preventScroll: true })

    const onKeydown = (e) => {
      if (e.key === 'Escape') close()
    }
    window.addEventListener('keydown', onKeydown)
    return () => {
      window.removeEventListener('keydown', onKeydown)
      close()
    }
  }, [close])

  const hasLink = Boolean(project.link)

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        onClick={close}
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
      >
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={close} />
        <motion.div
          ref={dialogRef}
          tabIndex={-1}
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.98 }}
          className={cn(
            'relative w-full max-w-4xl bg-card border border-border rounded-2xl shadow-2xl p-0 overflow-hidden',
          )}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between px-6 py-4 border-b border-border bg-background/50">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-bold">
                <Code2 className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2 id="case-study-title" className="text-xl font-bold tracking-tight">
                  {project.name}
                </h2>
                <p className="text-xs text-muted-foreground">
                  {project.role} &bull; {project.status}
                </p>
              </div>
            </div>
            <button
              onClick={close}
              aria-label="Close case study"
              className="rounded-lg p-2 text-muted-foreground hover:bg-secondary"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
          <div className="px-6 py-6 space-y-6 overflow-y-auto max-h-[70vh]">
            <p className="text-lg text-muted-foreground">{project.oneLiner}</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="font-semibold text-foreground">Problem</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {project.problem}
                </p>
                <h3 className="font-semibold text-foreground mt-4">My approach</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {project.approach}
                </p>
              </div>
              <div className="space-y-4">
                <h3 className="font-semibold text-foreground">Architecture</h3>
                <div className="rounded-xl border border-border bg-background p-4">
                  {project.diagram ? (
                    project.diagram
                  ) : (
                    <p className="text-sm text-muted-foreground italic">
                      Architecture diagram coming soon.
                    </p>
                  )}
                </div>
                <h3 className="font-semibold text-foreground mt-4">Tech used</h3>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-lg border border-border bg-secondary px-3 py-1 text-xs font-medium text-muted-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <h3 className="font-semibold text-foreground mt-4">Challenges</h3>
                <ul className="text-sm text-muted-foreground leading-relaxed space-y-2 list-triangle pl-5">
                  {project.challenges.map((c, i) => (
                    <li key={i}>{c}</li>
                  ))}
                </ul>
              </div>
            </div>

            {hasLink && (
              <div className="pt-4 border-t border-border">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-secondary"
                >
                  View on GitHub <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <p className="mt-2 text-xs text-muted-foreground">
                  Opens in a new tab.
                </p>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
