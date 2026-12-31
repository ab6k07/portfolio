import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Folder, ExternalLink } from 'lucide-react'
import { useSkillFilter } from '../context/SkillFilterContext'
import { PROJECT_ORDER, PROJECT_CASE_STUDIES } from '../data/projects'
import ProjectCard from './ProjectCard'
import CaseStudy from './CaseStudy'
import SectionTitle from './SectionTitle'

const CARD_VARIANTS = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, staggerChildren: 0.1 } },
}

const MORE_CARD_VARIANTS = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
}

function MoreProjectCard({ project }) {
  const hasLink = Boolean(project.link)
  return (
    <motion.button
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
      className="group relative flex flex-col rounded-2xl border border-border bg-card p-5 shadow-sm hover:shadow-md transition-all"
      aria-label={`View ${project.name} details`}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="h-8 w-8 rounded-xl bg-secondary flex items-center justify-center text-muted-foreground">
          <Folder className="h-5 w-5" aria-hidden="true" />
        </div>
        {hasLink && (
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg p-1.5 text-muted-foreground hover:text-teal transition-colors"
            aria-label={`Open ${project.name} repository`}
          >
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        )}
      </div>
      <h3 className="font-bold text-foreground leading-tight mb-1">{project.name}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2 mb-3 flex-1">
        {project.oneLiner}
      </p>
      <div className="mt-auto flex flex-wrap gap-2">
        {project.tech.slice(0, 4).map((t) => (
          <span
            key={t}
            className="rounded-lg border border-border px-2.5 py-0.5 text-[10px] font-medium text-muted-foreground"
          >
            {t}
          </span>
        ))}
        {project.tech.length > 4 && (
          <span className="rounded-lg border border-border px-2.5 py-0.5 text-[10px] font-medium text-muted-foreground">
            +{project.tech.length - 4}
          </span>
        )}
      </div>
    </motion.button>
  )
}

export default function Projects() {
  const { activeSkill } = useSkillFilter()
  const [openProject, setOpenProject] = useState(null)

  const projects = PROJECT_ORDER.map((id) => PROJECT_CASE_STUDIES[id])
  const featured = projects.filter((p) => p.link)
  const more = projects.filter((p) => !p.link)

  const highlighted = activeSkill
    ? new Set(
        Object.entries(PROJECT_CASE_STUDIES)
          .filter(([, p]) => p.tech.includes(activeSkill))
          .map(([id]) => id),
      )
    : null

  const open = (project) => {
    setOpenProject(project)
  }

  return (
    <section id="projects" className="relative min-h-[80vh] scroll-mt-24 px-6 py-24">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-12">
          <div>
            <SectionTitle number="03" title="Projects" />
            <p className="mt-3 text-muted-foreground">
              Click a card to open the case study. Filter by skill from the Skills
              section to highlight matching projects.
            </p>
          </div>
        </div>

        <motion.div
          variants={CARD_VARIANTS}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {featured.map((project) => {
            const isHighlighted =
              highlighted === null ? false : highlighted.has(project.id)
            return (
              <ProjectCard
                key={project.id}
                project={project}
                isHighlighted={isHighlighted}
                onOpen={() => open(project)}
              />
            )
          })}
        </motion.div>

        {activeSkill && highlighted.size === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-12 rounded-xl border border-border bg-card p-6 shadow-sm text-center text-muted-foreground"
          >
            No projects use {activeSkill} yet.
          </motion.div>
        )}

        {more.length > 0 && (
          <div className="mt-16">
            <h3 className="text-xl font-bold text-foreground mb-6">More projects</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {more.map((project) => (
                <motion.div
                  key={project.id}
                  variants={MORE_CARD_VARIANTS}
                  initial="hidden"
                  animate="visible"
                >
                  <MoreProjectCard project={project} />
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>

      <AnimatePresence>
        {openProject && (
          <CaseStudy project={openProject} onClose={() => setOpenProject(null)} />
        )}
      </AnimatePresence>
    </section>
  )
}
