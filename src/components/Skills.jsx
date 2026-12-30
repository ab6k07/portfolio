import { motion } from 'framer-motion'
import { useSkillFilter } from '../context/SkillFilterContext'
import {
  SKILL_GROUPS,
  PROJECTS,
  SKILL_TO_PROJECTS,
} from '../data/skills'
import { cn } from '../lib/utils'
import ScrollReveal from './ScrollReveal'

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
    setActiveSkill((current) => (current === skill ? null : skill))
  }

  return (
    <section id="skills" className="relative min-h-[85vh] scroll-mt-24 px-6 py-24 overflow-hidden">
      <div className="absolute inset-0 -z-10 grid-bg" />

      <div className="max-w-6xl mx-auto">
        <ScrollReveal className="mb-2">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-14">
            <div>
              <div className="flex items-end gap-4 mb-4">
                <span className="h-1 w-12 rounded-full bg-primary" />
                <h2 className="text-4xl md:text-6xl font-bold tracking-tight">Skills</h2>
              </div>
              <p className="text-muted-foreground max-w-md">
                Grouped by category. Click any skill to see which projects use
                it — click again to clear.
              </p>
            </div>
            {activeSkill && (
              <button
                onClick={clearFilter}
                className="flex items-center gap-1.5 rounded-lg border border-border bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-secondary data-[state=open]:bg-secondary"
                data-state={activeSkill ? 'open' : 'closed'}
                aria-label={`Clear ${activeSkill} filter`}
              >
                Clear filter
              </button>
            )}
          </div>
        </ScrollReveal>

        <motion.div
          variants={GROUP_VARIANTS}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-16"
        >
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.title}
              className="rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:shadow-md"
            >
              <h3 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-5">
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
          <ScrollReveal>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl border border-border bg-card p-6 shadow-sm"
            >
              <div className="flex items-start gap-3 mb-4">
                <span
                  className="shrink-0 rounded-lg border border-primary bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary"
                >
                  {activeSkill}
                </span>
                <div>
                  <p className="text-sm font-medium text-foreground mb-1">
                    Projects using {activeSkill}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {activeProjects.length} project{activeProjects.length !== 1 ? 's' : ''}
                  </p>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {activeProjects.length ? (
                  activeProjects.map((p) => (
                    <div
                      key={p.id}
                      className="rounded-xl border border-border bg-background p-4 flex flex-col"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <p className="text-sm font-medium text-foreground">{p.name}</p>
                        <span className="text-[10px] font-medium text-muted-foreground uppercase tracking-wider">
                          {p.status}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {p.link ? 'Published on GitHub' : 'Local build — no public repository'}
                      </p>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground">No published projects use this skill yet.</p>
                )}
              </div>
            </motion.div>
          </ScrollReveal>
        )}
      </div>
    </section>
  )
}
