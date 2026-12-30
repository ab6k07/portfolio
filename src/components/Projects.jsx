import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useSkillFilter } from '../context/SkillFilterContext'
import { PROJECT_ORDER, PROJECT_CASE_STUDIES } from '../data/projects'
import ProjectCard from './ProjectCard'
import CaseStudy from './CaseStudy'

const CARD_VARIANTS = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, staggerChildren: 0.1 } },
}

export default function Projects() {
  const { activeSkill } = useSkillFilter()
  const [openProject, setOpenProject] = useState(null)

  const projects = PROJECT_ORDER.map((id) => PROJECT_CASE_STUDIES[id])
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
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Projects</h2>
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
          {projects.map((project) => {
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
      </div>

      <AnimatePresence>
        {openProject && (
          <CaseStudy project={openProject} onClose={() => setOpenProject(null)} />
        )}
      </AnimatePresence>
    </section>
  )
}
