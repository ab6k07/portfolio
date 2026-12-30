import { motion } from 'framer-motion'
import { cn } from '../lib/utils'

const ITEM_VARIANTS = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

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

export default function Experience() {
  return (
    <section id="experience" className="relative min-h-[70vh] scroll-mt-24 px-6 py-24">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-12">
          Experience
        </h2>
        <div className="relative space-y-10">
          <div className="absolute left-[10px] top-0 bottom-0 w-px bg-border" />
          {ROLES.map((role, i) => {
            const isLast = i === ROLES.length - 1
            return (
              <motion.div
                key={role.company}
                variants={ITEM_VARIANTS}
                initial="hidden"
                animate="visible"
                style={{ transitionDelay: `${i * 100}ms` }}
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
                    <p className="text-sm font-medium text-primary">{role.title}</p>
                    <p className="text-xs text-muted-foreground">{role.type}</p>
                  </div>
                  <span className="text-xs font-medium text-muted-foreground whitespace-nowrap">
                    {role.date}
                  </span>
                </div>
                <ul className="text-sm text-muted-foreground leading-relaxed space-y-2 list-disc pl-5">
                  {role.bullets.map((b, j) => (
                    <li key={j}>{b}</li>
                  ))}
                </ul>
                {!isLast && (
                  <div className="absolute left-[10px] top-[48px] bottom-[-10px] w-px bg-border/40" />
                )}
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
