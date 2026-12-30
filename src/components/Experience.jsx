import { useState } from 'react'
import { cn } from '../lib/utils'
import { motion, AnimatePresence } from 'framer-motion'
import FlauxMediaCaseStudy from './FlauxMediaCaseStudy'

const ROLES = [
  {
    id: 'dwello',
    company: 'Dwello',
    title: 'Co-Founder & CEO',
    type: 'SaaS for PG property management',
    date: 'Present',
    bullets: [
      'Lead a founding team with a CTO and COO building property management software for PG owners in Indian metro cities.',
      'Product includes Razorpay payments and a smart address-sync onboarding feature that reduces manual steps.',
      'Own product design (owner and tenant app prototype), competitor analysis and a zero-budget growth strategy.',
    ],
  },
  {
    id: 'flaux',
    company: 'The Flaux Media',
    title: 'Co-Founder & Creative Director',
    type: 'Creative & digital marketing agency',
    date: 'Present',
    bullets: [
      'Co-founded a creative and digital marketing agency in South Bengaluru helping restaurants, cafés and growing brands turn attention into walk-ins, orders and enquiries.',
      'Services include graphic design, social media marketing, film and photography, web development, and performance marketing (Meta and Google ads).',
      'Worked with brands including Stories Brewery & Kitchen, Madhuram Cafe, CNU, 101, Global Computers, Macaw, Moai and Stories 2.0.',
    ],
  },
]

export default function Experience() {
  const [active, setActive] = useState(null)
  const [openFlaux, setOpenFlaux] = useState(false)

  return (
    <section id="experience" className="relative">
      <div className="section-head mb-3">
        <span className="kicker">02</span>
        <h2>Experience</h2>
      </div>

      <div className="entries">
        {ROLES.map((role) => (
          <div
            key={role.id}
            className={cn(
              'entry',
              active === role.id ? 'bg-secondary' : '',
            )}
            onMouseEnter={() => {
              setActive(role.id)
              if (role.id !== 'flaux') setOpenFlaux(false)
            }}
            onMouseLeave={() => setActive(null)}
            onFocus={() => setActive(role.id)}
            onBlur={() => setActive(null)}
            onClick={() => {
              if (role.id === 'flaux') {
                setOpenFlaux(true)
              }
            }}
            tabIndex={0}
            role="button"
            aria-label={`View details for ${role.company}`}
          >
            <div className="entry-visual">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <rect x="2" y="3" width="20" height="14" rx="2" ry="2" fill="none" stroke="currentColor" strokeWidth="1" />
                <line x1="8" y1="21" x2="16" y2="21" stroke="currentColor" strokeWidth="1" />
                <line x1="12" y1="17" x2="12" y2="21" stroke="currentColor" strokeWidth="1" />
              </svg>
            </div>
            <div className="entry-info">
              <div className="flex items-baseline gap-1 mb-1">
                <h3 className="entry-title">{role.company}</h3>
                <span className="entry-subtitle">{role.title}</span>
              </div>
              <p className="text-xs text-muted">{role.type}</p>
              <div className="entry-meta mt-2">
                <span className="text-xs text-muted">{role.date}</span>
              </div>
            </div>
            <span className="entry-arrow">→</span>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {openFlaux && (
          <FlauxMediaCaseStudy onClose={() => setOpenFlaux(false)} />
        )}
      </AnimatePresence>
    </section>
  )
}
