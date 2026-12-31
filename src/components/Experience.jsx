import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { cn } from '../lib/utils'
import SectionTitle from './SectionTitle'

const ROLES = [
  {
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
    company: 'The Flaux Media',
    title: 'Co-Founder & Creative Designer',
    type: 'Freelance creative studio',
    date: 'Present',
    bullets: [
      'Deliver freelance client work in video editing, graphic design, branding and social media content.',
    ],
  },
]

const ITEM_VARIANTS = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

export default function Experience() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [reduced, setReduced] = useState(false)
  const tabRefs = useRef([])
  const [rects, setRects] = useState([])

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(media.matches)
    return () => media.removeEventListener('change', () => setReduced(media.matches))
  }, [])

  useEffect(() => {
    const observer = new ResizeObserver(() => {
      requestAnimationFrame(() => {
        setRects(
          tabRefs.current.map((ref) =>
            ref.current ? { left: ref.current.offsetLeft, width: ref.current.offsetWidth } : null,
          ),
        )
      })
    })
    tabRefs.current.forEach((ref) => {
      if (ref.current) observer.observe(ref.current)
    })
    return () => observer.disconnect()
  }, [])

  const activeRect = rects[activeIndex] || { left: 0, width: 0 }
  const role = ROLES[activeIndex]

  return (
    <section id="experience" className="relative min-h-[70vh] scroll-mt-24 px-6 py-24">
      <div className="max-w-3xl mx-auto">
        <SectionTitle number="04" title="Experience" />

        <div className="flex flex-col gap-8">
          <div className="relative flex items-end gap-6 mb-8">
            {ROLES.map((role, i) => (
              <button
                key={role.company}
                ref={(el) => (tabRefs.current[i] = el)}
                onClick={() => setActiveIndex(i)}
                className={cn(
                  'text-sm font-medium transition-colors hover:text-teal',
                  i === activeIndex ? 'text-teal' : 'text-muted-foreground',
                )}
              >
                {role.company}
              </button>
            ))}
            <motion.div
              className="absolute bottom-0 left-0 h-1 bg-teal rounded-full"
              animate={reduced ? {} : { left: activeRect.left, width: activeRect.width }}
              transition={{
                type: 'spring',
                stiffness: 500,
                damping: 30,
                ...(reduced && { duration: 0 }),
              }}
            />
          </div>

          <motion.div
            variants={ITEM_VARIANTS}
            initial="hidden"
            animate="visible"
            className="relative group pl-12"
          >
            <div
              className={cn(
                'absolute left-[10px] top-3 h-3 w-3 rounded-full border-2',
                'transition-all duration-300 group-hover:scale-125',
              )}
            />
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-3 mb-2">
              <div>
                <h3 className="font-bold text-foreground">{role.company}</h3>
                <p className="text-sm font-medium text-teal">{role.title}</p>
                <p className="text-xs text-muted-foreground">{role.type}</p>
              </div>
              <span className="text-xs font-medium text-muted-foreground whitespace-nowrap">
                {role.date}
              </span>
            </div>
            <ul className="text-sm text-muted-foreground leading-relaxed space-y-2 list-triangle pl-5">
              {role.bullets.map((b, j) => (
                <li key={j}>{b}</li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
