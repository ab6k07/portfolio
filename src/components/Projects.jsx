import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '../lib/utils'
import { useSkillFilter } from '../context/SkillFilterContext'
import { PROJECT_CASE_STUDIES } from '../data/projects'
import CaseStudy from './CaseStudy'

const FEATURED = ['cloudlens', 'cloudfit', 'collegecompass']
const SMALLER = ['civicresolve', 'personalai']

const ICONS = {
  cloudlens: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2" y="3" width="20" height="14" rx="2" fill="none" stroke="currentColor" strokeWidth="1" />
      <circle cx="7" cy="10" r="2" fill="none" stroke="currentColor" strokeWidth="1" />
      <circle cx="12" cy="10" r="2" fill="none" stroke="currentColor" strokeWidth="1" />
      <circle cx="17" cy="10" r="2" fill="none" stroke="currentColor" strokeWidth="1" />
      <path d="M7 16h10" stroke="currentColor" strokeWidth="1" fill="none" strokeLinecap="round" />
    </svg>
  ),
  cloudfit: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="2" ry="2" fill="none" stroke="currentColor" strokeWidth="1" />
      <line x1="3" y1="9" x2="21" y2="9" stroke="currentColor" strokeWidth="1" />
      <line x1="9" y1="21" x2="9" y2="9" stroke="currentColor" strokeWidth="1" />
    </svg>
  ),
  collegecompass: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <polygon points="12 2 2 7 12 12 22 7 12 2" fill="none" stroke="currentColor" strokeWidth="1" />
      <line x1="12" y1="7" x2="12" y2="12" stroke="currentColor" strokeWidth="1" />
      <line x1="2" y1="17" x2="22" y2="17" stroke="currentColor" strokeWidth="1" />
      <line x1="12" y1="12" x2="12" y2="17" stroke="currentColor" strokeWidth="1" />
    </svg>
  ),
  civicresolve: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2" y="3" width="20" height="14" rx="2" fill="none" stroke="currentColor" strokeWidth="1" />
      <circle cx="8" cy="8" r="2" fill="currentColor" />
      <circle cx="12" cy="8" r="2" fill="currentColor" />
      <circle cx="16" cy="8" r="2" fill="currentColor" />
      <path d="M4 16h16" stroke="currentColor" strokeWidth="1" fill="none" strokeLinecap="round" />
    </svg>
  ),
  personalai: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 2L2 7l10 5 10-5-10-5z" fill="none" stroke="currentColor" strokeWidth="1" />
      <path d="M2 17l10 5 10-5" fill="none" stroke="currentColor" strokeWidth="1" />
      <line x1="12" y1="12" x2="12" y2="17" stroke="currentColor" strokeWidth="1" />
    </svg>
  ),
}

export default function Projects() {
  const { activeSkill } = useSkillFilter()
  const [openProject, setOpenProject] = useState(null)

  const featured = FEATURED.map((id) => PROJECT_CASE_STUDIES[id])
  const smaller = SMALLER.map((id) => PROJECT_CASE_STUDIES[id])

  const open = (project) => {
    setOpenProject(project)
  }

  return (
    <section id="projects" className="relative">
      <div className="section-head mb-3">
        <span className="kicker">03</span>
        <h2>Projects</h2>
      </div>

      {/* Featured: alternating rows */}
      <div className="space-y-3 mb-8">
        {featured.map((project, i) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0, transition: { duration: 0.5 } }}
            viewport={{ once: true, amount: 0.15 }}
            className={cn(
              'entry flex-row',
              i % 2 === 1 ? 'flex-row-reverse' : '',
            )}
            onMouseEnter={() => setOpenProject(null)}
            onClick={() => open(project)}
            tabIndex={0}
            role="button"
            aria-label={`Open case study for ${project.name}`}
          >
            <div className="entry-visual">
              {ICONS[project.id]}
            </div>
            <div className="entry-info">
              <div className="flex items-baseline gap-1 mb-1">
                <h3 className="entry-title">{project.name}</h3>
                <span className="entry-subtitle">{project.role}</span>
              </div>
              <p className="entry-desc">{project.oneLiner}</p>
              <div className="entry-meta">
                {project.tech.slice(0, 4).map((t) => (
                  <span key={t} className="tech-tag">{t}</span>
                ))}
                {project.tech.length > 4 && (
                  <span className="tech-tag">+{project.tech.length - 4}</span>
                )}
              </div>
            </div>
            <span className="entry-arrow">→</span>
          </motion.div>
        ))}
      </div>

      {/* Smaller: card grid */}
      <div className="mb-8">
        <h3 className="font-semibold text-lg text-foreground mb-3">More</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {smaller.map((project) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0, transition: { duration: 0.5 } }}
              viewport={{ once: true, amount: 0.15 }}
              className="p-3 rounded-xl transition-all duration-300 hover:bg-secondary cursor-pointer"
              onClick={() => open(project)}
              tabIndex={0}
              role="button"
              aria-label={`Open case study for ${project.name}`}
            >
              <h4 className="font-semibold text-base text-foreground mb-1">{project.name}</h4>
              <p className="text-xs text-accent font-medium mb-2">{project.role}</p>
              <p className="text-xs text-muted mb-3 line-clamp-2">{project.oneLiner}</p>
              <div className="flex flex-wrap gap-1">
                {project.tech.slice(0, 3).map((t) => (
                  <span key={t} className="tech-tag">{t}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {openProject && (
          <CaseStudy project={openProject} onClose={() => setOpenProject(null)} />
        )}
      </AnimatePresence>
    </section>
  )
}
