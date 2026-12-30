import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { cn } from '../lib/utils'

export default function ProjectCard({ project, isHighlighted, onOpen }) {
  return (
    <motion.button
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
      onClick={onOpen}
      className={cn(
        'group relative flex flex-col rounded-2xl border border-border bg-card p-6 shadow-sm hover:shadow-lg transition-all',
        isHighlighted
          ? 'ring-2 ring-primary ring-offset-1 ring-offset-background bg-secondary/30'
          : '',
      )}
      role="option"
      aria-selected={isHighlighted}
      aria-label={`Open case study for ${project.name}`}
    >
      <div className="flex items-start justify-between gap-3 mb-2">
        <div className="flex items-center gap-2">
          <span className="h-8 w-8 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-bold">
            <span className="text-xs" aria-hidden="true">
              {project.name.charAt(0)}
            </span>
          </span>
          <div>
            <h3 className="font-bold text-foreground leading-tight">{project.name}</h3>
            <span className="text-xs font-medium text-primary">
              {project.role}
            </span>
          </div>
        </div>
        <span
          className={cn(
            'rounded-full px-2.5 py-0.5 text-xs font-medium',
            project.link ? 'bg-green/10 text-green-700 border border-green/20' : 'bg-muted text-muted-foreground',
          )}
        >
          {project.link ? 'Published' : 'In progress'}
        </span>
      </div>
      <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-3">
        {project.oneLiner}
      </p>
      <div className="flex flex-wrap gap-2 mb-4">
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
      <div className="mt-auto flex items-center justify-between">
        <span className="text-xs text-muted-foreground">{project.status}</span>
        <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary" aria-hidden="true" />
      </div>
    </motion.button>
  )
}
