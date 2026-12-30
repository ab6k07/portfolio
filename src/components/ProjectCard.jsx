import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { cn } from '../lib/utils'
import { useReducedMotion } from '../lib/motion'

// Placeholder project preview — replace with real screenshots when available.
const PREVIEW = (
  <svg viewBox="0 0 16 9" aria-hidden="true">
    <rect width="16" height="9" rx="1" fill="currentColor" opacity="0.12" />
    <circle cx="2" cy="2" r="0.5" fill="currentColor" opacity="0.6" />
    <circle cx="4" cy="2" r="0.5" fill="currentColor" opacity="0.4" />
    <circle cx="6" cy="2" r="0.5" fill="currentColor" opacity="0.3" />
    <rect x="1" y="5" width="4" height="1.5" rx="0.75" fill="currentColor" opacity="0.25" />
    <rect x="1" y="7" width="10" height="0.5" rx="0.25" fill="currentColor" opacity="0.15" />
  </svg>
)

export default function ProjectCard({ project, isHighlighted, onOpen }) {
  const reduced = useReducedMotion()

  return (
    <motion.button
      whileTap={{ scale: 0.97 }}
      onClick={onOpen}
      data-cursor-hover
      className={cn(
        'group relative flex flex-col rounded-2xl border border-border bg-card p-0 overflow-hidden shadow-sm hover:shadow-xl transition-colors preserve-3d',
        isHighlighted
          ? 'ring-2 ring-primary ring-offset-1 ring-offset-background bg-secondary/30'
          : '',
      )}
      role="option"
      aria-selected={isHighlighted}
      aria-label={`Open case study for ${project.name}`}
    >
      {/* Laptop-frame preview */}
      <div className="relative h-48 md:h-56 overflow-hidden border-b border-border">
        <div className="laptop-frame w-full h-full">
          <div className="laptop-screen w-full h-full flex items-center justify-center p-4">
            <div
              className={cn(
                'flex flex-col items-center gap-3 opacity-60 group-hover:opacity-100 transition-opacity',
                reduced ? '' : 'animate-pulse',
              )}
            >
              <div className="w-16 h-10 rounded-lg bg-border/60 mb-2" />
              {PREVIEW}
              <span className="text-[10px] text-muted-foreground uppercase tracking-wider">
                {project.link ? 'Live preview' : 'Preview coming soon'}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-3 mb-2">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-bold shadow-sm">
              <span className="text-xs" aria-hidden="true">
                {project.name.charAt(0)}
              </span>
            </div>
            <div>
              <h3 className="font-bold text-foreground leading-tight">{project.name}</h3>
              <span className="text-xs font-medium text-primary">
                {project.role}
              </span>
            </div>
          </div>
          <span
            className={cn(
              'rounded-full px-2 py-0.5 text-[10px] font-medium',
              project.link ? 'bg-green/10 text-green-700 border border-green/20' : 'bg-muted text-muted-foreground',
            )}
          >
            {project.link ? 'Published' : 'In progress'}
          </span>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-3">
          {project.oneLiner}
        </p>
        <div className="flex flex-wrap gap-2 mb-5">
          {project.tech.slice(0, 5).map((t) => (
            <span key={t} className="rounded-lg border border-border px-2.5 py-1 text-xs text-muted-foreground">
              {t}
            </span>
          ))}
          {project.tech.length > 5 && (
            <span className="rounded-lg border border-border px-2.5 py-1 text-xs text-muted-foreground">
              +{project.tech.length - 5}
            </span>
          )}
        </div>
        <div className="mt-auto flex items-center justify-between pt-3 border-t border-border/50">
          <span className="text-xs text-muted-foreground">{project.status}</span>
          <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" aria-hidden="true" />
        </div>
      </div>
    </motion.button>
  )
}
