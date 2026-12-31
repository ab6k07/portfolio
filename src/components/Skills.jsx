import { motion } from 'framer-motion'
import { useSkillFilter } from '../context/SkillFilterContext'
import SectionTitle from './SectionTitle'
import {
  SKILL_GROUPS,
  PROJECTS,
  SKILL_TO_PROJECTS,
} from '../data/skills'
import { cn } from '../lib/utils'

const CHIP_VARIANTS = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
}

const GROUP_VARIANTS = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.4, staggerChildren: 0.06 },
  },
}

export default function Skills() {
  const { activeSkill, setActiveSkill, clearFilter } = useSkillFilter()

  const activeProjects = activeSkill
    ? PROJECTS.filter((p) =>
        SKILL_TO_PROJECTS[activeSkill]?.includes(p.id)
      )
    : []

  const toggleSkill = (skill) => {
    setActiveSkill(activeSkill === skill ? null : skill)
  }

  return (
    <section id="skills" className="relative min-h-[70vh] scroll-mt-24 px-6 py-24">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-12">
          <div>
            <SectionTitle number="02" title="Skills" />
            <p className="mt-3 text-muted-foreground">
              Grouped by category. Click a skill to see which projects use it.
            </p>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2"
          >
            {activeSkill && (
              <button
                onClick={clearFilter}
                className="flex items-center gap-1.5 rounded-lg border border-border bg-background px-3 py-2 text-sm font-medium transition-colors hover:bg-secondary"
                aria-label={`Clear ${activeSkill} filter`}
              >
                <span className="text-muted-foreground">Clear filter</span>
              </button>
            )}
          </motion.div>
        </div>

        <motion.div
          variants={GROUP_VARIANTS}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.title}
              className="rounded-xl border border-border bg-card p-5 shadow-sm hover:shadow-md transition-all"
            >
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-4">
                {group.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => {
                  const isActive = activeSkill === skill
                  const projectCount =
                    SKILL_TO_PROJECTS[skill]?.length ?? 0
                  return (
                    <motion.button
                      key={skill}
                      onClick={() => toggleSkill(skill)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      layoutId={`chip-${skill}`}
                      className={cn(
                        'flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition-all duration-200',
                        isActive
                          ? 'border-primary bg-primary text-primary-foreground shadow-md'
                          : 'border-border text-muted-foreground hover:bg-secondary hover:border-border/50',
                      )}
                      aria-pressed={isActive}
                    >
                      {skill}
                      {projectCount > 0 && (
                        <span
                          className="ml-auto h-5 w-5 rounded-full bg-primary/10 text-primary text-[10px] font-bold flex items-center justify-center px-1.5"
                          aria-hidden="true"
                        >
                          {projectCount}
                        </span>
                      )}
                    </motion.button>
                  )
                })}
              </div>
            </div>
          ))}
        </motion.div>

        {activeSkill && (
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="mt-12 rounded-xl border border-border bg-card p-6 shadow-sm"
          >
            <div className="flex items-start gap-3">
              <span
                className="shrink-0 rounded-lg border border-primary bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary"
              >
                {activeSkill}
              </span>
              <div>
                <p className="text-sm font-medium text-foreground mb-1">
                  Projects that use {activeSkill}
                </p>
                <ul className="text-sm text-muted-foreground space-y-1 list-triangle pl-5">
                  {activeProjects.length ? (
                    activeProjects.map((p) => (
                      <li key={p.id}>
                        {p.name}{' '}
                        <span className="text-xs text-muted-foreground">— {p.status}</span>
                      </li>
                    ))
                  ) : (
                    <li>No published projects yet.</li>
                  )}
                </ul>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  )
}
