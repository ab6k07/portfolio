import React, { Suspense, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Code2 } from 'lucide-react'

const CloudLensDemo = React.lazy(() => import('./demos/CloudLensDemo'))
const CloudFitDemo = React.lazy(() => import('./demos/CloudFitDemo'))
const CollegeCompassDemo = React.lazy(() => import('./demos/CollegeCompassDemo'))
const CivicResolveDemo = React.lazy(() => import('./demos/CivicResolveDemo'))
const DwelloDemo = React.lazy(() => import('./demos/DwelloDemo'))

const DEMO_PROJECTS = ['cloudlens', 'cloudfit', 'collegecompass', 'civicresolve', 'dwello']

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
        className="fixed inset-0 z-50 flex items-center justify-center p-6 md:p-8"
        onClick={close}
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
      >
        <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm" onClick={close} />
        <motion.div
          ref={dialogRef}
          tabIndex={-1}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          className="relative w-full max-w-4xl bg-slate-900 border border-slate-700 rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between px-6 py-5 border-b border-slate-700 bg-slate-900/50">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-lg bg-accent/10 flex items-center justify-center text-accent font-bold">
                <Code2 className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2 id="case-study-title" className="font-bold text-lg tracking-tight">
                  {project.name}
                </h2>
                <p className="text-xs text-accent font-medium uppercase tracking-wider">
                  {project.role} &bull; {project.status}
                </p>
              </div>
            </div>
            <button
              onClick={close}
              aria-label="Close case study"
              className="rounded p-2 text-slate-400 hover:text-foreground hover:bg-slate-800 transition-colors"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="px-6 py-6 space-y-8 overflow-y-auto max-h-[65vh]">
            <p className="text-lg text-slate-400 leading-relaxed">
              {project.oneLiner}
            </p>

            {hasLink && (
              <div className="flex justify-center">
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-foreground hover:text-accent transition-colors"
                >
                  View on GitHub <span aria-hidden="true">→</span>
                </a>
              </div>
            )}

            {DEMO_PROJECTS.includes(project.id) && (
              <div className="mt-6">
                <Suspense
                  fallback={
                    <div className="h-72 rounded-lg border border-slate-700 bg-slate-800/50 animate-pulse" />
                  }
                >
                  {project.id === 'cloudlens' && <CloudLensDemo />}
                  {project.id === 'cloudfit' && <CloudFitDemo />}
                  {project.id === 'collegecompass' && <CollegeCompassDemo />}
                  {project.id === 'civicresolve' && <CivicResolveDemo />}
                  {project.id === 'dwello' && <DwelloDemo />}
                </Suspense>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-5">
                <h3 className="font-bold text-base text-foreground">The problem</h3>
                <p className="text-slate-400 leading-relaxed">{project.problem}</p>
                <h3 className="font-bold text-base mt-6 text-foreground">What I built</h3>
                <p className="text-slate-400 leading-relaxed">{project.approach}</p>
                {project.result && (
                  <div className="mt-6">
                    <h3 className="font-bold text-base text-foreground">Result</h3>
                    <p className="text-slate-400 leading-relaxed">{project.result}</p>
                  </div>
                )}
              </div>
              <div className="space-y-5">
                {project.diagram && (
                  <div className="rounded-lg border border-slate-700 bg-slate-800 p-5">
                    <h3 className="font-bold text-base mb-3 text-foreground">How it works</h3>
                    {/* Force diagram SVG colors to be light on dark background */}
                    <div className="text-slate-200">
                      {project.diagram}
                    </div>
                  </div>
                )}
                <div>
                  <h3 className="font-bold text-base mb-3 text-foreground">Tech used</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full px-2.5 py-1 text-xs text-accent font-medium bg-accent/10 border border-accent/20"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-base mb-3 text-foreground">Challenges</h3>
                  <ul className="text-sm text-slate-400 leading-relaxed space-y-2 list-disc pl-5">
                    {project.challenges.map((c, i) => (
                      <li key={i}>{c}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
