import { motion } from 'framer-motion'

const ITEM_VARIANTS = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

const EDUCATION = [
  {
    institution: 'Alliance University, Bengaluru',
    degree: 'B.Tech CSE (Cloud Computing)',
    date: '2023 – 2027',
    note: 'Final-year',
  },
  {
    institution: 'Karnataka State Board',
    degree: '2nd PUC',
    date: '2021 – 2023',
    note: null,
  },
]

const CERTIFICATIONS = [
  'Microsoft Azure Fundamentals (AZ-900)',
  'NPTEL: Database Management Systems',
  'NPTEL: Theory of Computation',
  'Coursera: Cloud Computing Concepts',
  'Coursera: Kubernetes Architecture',
  'Coursera: Docker',
]

const LEADERSHIP = [
  {
    role: 'Technical Team Member, SIG',
    org: 'Alliance University',
    detail: 'Supported student projects and technology workshops.',
  },
  {
    role: 'Design and Creative Team, GDG',
    org: 'Alliance University',
    detail: 'Created visual assets for events and hackathons.',
  },
]

export default function Education() {
  return (
    <section id="education" className="relative min-h-[70vh] scroll-mt-24 px-6 py-24">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-12">
          Education &amp; Certifications
        </h2>

        <div className="mb-12">
          <h3 className="text-xl font-bold text-foreground mb-6">Education</h3>
          <div className="space-y-6">
            {EDUCATION.map((item, i) => (
              <motion.div
                key={item.institution}
                variants={ITEM_VARIANTS}
                initial="hidden"
                animate="visible"
                style={{ transitionDelay: `${i * 100}ms` }}
                className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 p-4 rounded-xl border border-border bg-card"
              >
                <div>
                  <h4 className="font-bold text-foreground">{item.institution}</h4>
                  <p className="text-sm text-primary font-medium">{item.degree}</p>
                  <p className="text-xs text-muted-foreground">
                    {item.date} {item.note && `· ${item.note}`}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mb-12">
          <h3 className="text-xl font-bold text-foreground mb-6">Certifications</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {CERTIFICATIONS.map((c, i) => (
              <motion.div
                key={c}
                variants={ITEM_VARIANTS}
                initial="hidden"
                animate="visible"
                style={{ transitionDelay: `${i * 80}ms` }}
                className="rounded-lg border border-border bg-background p-3 text-center text-sm text-muted-foreground"
              >
                {c}
              </motion.div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-xl font-bold text-foreground mb-6">Leadership</h3>
          <div className="space-y-4">
            {LEADERSHIP.map((item, i) => (
              <motion.div
                key={item.role}
                variants={ITEM_VARIANTS}
                initial="hidden"
                animate="visible"
                style={{ transitionDelay: `${i * 100}ms` }}
                className="flex flex-col gap-1 p-4 rounded-xl border border-border bg-card"
              >
                <h4 className="font-bold text-foreground">{item.role}</h4>
                <p className="text-sm font-medium text-primary">{item.org}</p>
                <p className="text-sm text-muted-foreground">{item.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
