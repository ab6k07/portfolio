import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PROJECT_CASE_STUDIES } from '../data/projects'
import CaseStudy from './CaseStudy'

import CloudLensPreview from './previews/CloudLensPreview'
import CloudFitPreview from './previews/CloudFitPreview'
import CollegeCompassPreview from './previews/CollegeCompassPreview'
import CivicResolvePreview from './previews/CivicResolvePreview'
import PersonalAIPreview from './previews/PersonalAIPreview'

const PREVIEWS = {
  cloudlens: CloudLensPreview,
  cloudfit: CloudFitPreview,
  collegecompass: CollegeCompassPreview,
  civicresolve: CivicResolvePreview,
  personalai: PersonalAIPreview,
}

const LINK_ICONS = {
  github: (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      className="h-4 w-4"
    >
      <path
        fillRule="evenodd"
        d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-1.15-1.23-.24-.4-.42-.79-.51-1.01-.1-.19-.15-.49.02-.63.43-.03.81.28.84.58.06.34.22 1.06.84 1.48 1.49 2.2 3.27 1.56 3.27 1.56.94 1.44 1.99 1.03 2.47.63.24-.49.61-1.01 1.1-1.21-1.28-.29-2.16-.79-2.16-2.41 0-.53.19-1.02.51-1.38-.05-.13-.22-.64.02-1.34 0 0 .42-.13 1.37 1.52a4.3 4.3 0 0 1 1.18-.37 4.3 4.3 0 0 1 1.18.37c.95-1.65 1.37-1.52 1.37-1.52.24.7.07 1.21.02 1.34.32.36.51.85.51 1.38 0 1.62-.88 2.12-2.16 2.41.17.19.35.56.35 1 0 .72 0 1.41-.01 1.64-.01.22.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8"
      />
    </svg>
  ),
  linkedin: (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      className="h-4 w-4"
    >
      <path
        fillRule="evenodd"
        d="M1.175 0h3.667C5.08 0 5.6.514 5.6 1.146v13.708c0 .632-.52 1.146-1.158 1.146H1.175C.526 14.854 0 14.34 0 13.708V1.146C0 .514.526 0 1.175 0zm4.943 7.304c-.764 0-1.225-.59-1.225-1.34v-1.216h2.003v-2.48H4.971v-2.3c0-.143 0-.286.014-.424.013-.14.032-.3.077-.428.067-.17.18-.34.37-.46.133-.086.29-.166.457-.248.23-.113.48-.225.75-.328.27-.104.54-.198.82-.282l.001-.125V1.146c0-.632.52-1.146 1.158-1.146H6.95c.636 0 1.158.514 1.158 1.146v11.11c0 .632-.522 1.146-1.158 1.146H4.943zM14.65 1.146c0-.632-.52-1.146-1.158-1.146H8.518c-.636 0-1.158.514-1.158 1.146v11.11c0 .632.522 1.146 1.158 1.146h4.973c.636 0 1.158-.514 1.158-1.146V1.146zm-1.395 11.11h-.001v-3.46c0-.637-.44-1.11-1.072-1.11-1.005 0-1.183.628-1.183 1.26v2.52h-.001v-2.52c0-.632-.52-1.146-1.158-1.146H6.95v-2.48h2.002v1.248c0 .748.44 1.233 1.174 1.233.736 0 1.21-.487 1.21-1.16v-1.27h-.001l-.001-.006V1.146z"
      />
    </svg>
  ),
}

const FEATURED = ['cloudlens', 'cloudfit', 'collegecompass']
const SMALLER = ['civicresolve', 'personalai']

export default function Projects() {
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
        <span className="entry-arrow">→</span>
      </div>

      {/* Featured: full-width stacked previews */}
      <div className="space-y-12 mb-8">
        {featured.map((project) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0, transition: { duration: 0.5 } }}
            viewport={{ once: true, amount: 0.15 }}
            className="rounded-xl border border-slate-700 bg-slate-800/30 p-4 md:p-6 overflow-hidden"
            onClick={() => open(project)}
            tabIndex={0}
            role="button"
            aria-label={`Open case study for ${project.name}`}
          >
            <div className="mb-4">
              {(() => {
                const Preview = PREVIEWS[project.id]
                return <Preview />
              })()}
            </div>
            <div className="space-y-3">
              <div className="flex items-baseline gap-2">
                <h3 className="entry-title text-base md:text-lg font-bold text-foreground">
                  {project.name}
                </h3>
                <span className="entry-arrow">→</span>
              </div>
              <p className="entry-desc text-sm text-slate-400 leading-relaxed">
                {project.oneLiner}
              </p>
              <div className="entry-meta flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span key={t} className="tech-tag text-xs">
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex items-center gap-4 pt-2 border-t border-slate-700/30">
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-xs font-medium text-foreground hover:text-accent transition-colors"
                  >
                    {LINK_ICONS.github} View on GitHub
                  </a>
                )}
                {project.status === 'In progress (capstone)' && (
                  <span className="text-xs font-medium text-rose-400 uppercase tracking-wider">
                    In development
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* More: smaller previews in a grid */}
      <div className="mb-8">
        <h3 className="font-semibold text-lg text-foreground mb-3">More</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {smaller.map((project) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0, transition: { duration: 0.5 } }}
              viewport={{ once: true, amount: 0.15 }}
              className="rounded-xl border border-slate-700 bg-slate-800/30 p-3 overflow-hidden"
              onClick={() => open(project)}
              tabIndex={0}
              role="button"
              aria-label={`Open case study for ${project.name}`}
            >
              <div className="mb-3">
                {(() => {
                  const Preview = PREVIEWS[project.id]
                  return <Preview />
                })()}
              </div>
              <div className="space-y-2">
                <div className="flex items-baseline gap-2">
                  <h4 className="font-semibold text-sm text-foreground">{project.name}</h4>
                  <span className="entry-arrow">→</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
                  {project.oneLiner}
                </p>
                <div className="entry-meta flex flex-wrap gap-1 mt-1">
                  {project.tech.slice(0, 3).map((t) => (
                    <span key={t} className="tech-tag text-[10px]">
                      {t}
                    </span>
                  ))}
                </div>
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
