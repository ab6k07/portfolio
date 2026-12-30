import { motion } from 'framer-motion'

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
    <section id="education" className="relative">
      <div className="section-head mb-3">
        <span className="kicker">04</span>
        <h2>Education</h2>
      </div>

      <div className="space-y-3">
        {EDUCATION.map((item) => (
          <div key={item.institution} className="mb-2">
            <h4 className="font-semibold text-base text-foreground">{item.institution}</h4>
            <p className="text-sm text-accent font-medium">{item.degree}</p>
            <p className="text-xs text-muted">
              {item.date} {item.note && `· ${item.note}`}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-4">
        <h3 className="font-semibold text-lg text-foreground mb-2">Certifications</h3>
        <div className="flex flex-wrap gap-2">
          {CERTIFICATIONS.map((c) => (
            <span key={c} className="tech-tag">
              {c}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-4">
        <h3 className="font-semibold text-lg text-foreground mb-2">Leadership</h3>
        <div className="space-y-2">
          {LEADERSHIP.map((item) => (
            <div key={item.role} className="mb-1">
              <h4 className="font-semibold text-sm text-foreground">{item.role}</h4>
              <p className="text-sm text-accent font-medium">{item.org}</p>
              <p className="text-xs text-muted">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
