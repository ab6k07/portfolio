import { motion } from 'framer-motion'
import { Mail, ExternalLink } from 'lucide-react'

const ITEM_VARIANTS = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
}

const CONTACTS = [
  {
    label: 'Email',
    href: 'mailto:abhishekrmaurya0728@gmail.com',
    icon: <Mail className="h-5 w-5" aria-hidden="true" />,
    text: 'abhishekrmaurya0728@gmail.com',
    note: 'No phone number is published on this site.',
  },
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/abhishek-maurya-9201b52b4',
    icon: <ExternalLink className="h-5 w-5" aria-hidden="true" />,
    text: 'linkedin.com/in/abhishek-maurya-9201b52b4',
    note: 'Opens in a new tab.',
  },
  {
    label: 'GitHub',
    href: 'https://github.com/ab6k07',
    icon: <ExternalLink className="h-5 w-5" aria-hidden="true" />,
    text: 'github.com/ab6k07',
    note: 'Opens in a new tab.',
  },
]

export default function Contact() {
  return (
    <section id="contact" className="relative min-h-[70vh] scroll-mt-24 px-6 py-24">
      <div className="max-w-3xl mx-auto">
        <div className="flex flex-col items-center text-center mb-12">
          <motion.h2
            variants={ITEM_VARIANTS}
            initial="hidden"
            animate="visible"
            className="text-3xl md:text-5xl font-bold tracking-tight"
          >
            Get in touch
          </motion.h2>
          <motion.p
            variants={ITEM_VARIANTS}
            initial="hidden"
            animate="visible"
            style={{ transitionDelay: '80ms' }}
            className="mt-4 text-muted-foreground max-w-md"
          >
            Open to software engineering internship opportunities. Reach out via
            email, LinkedIn or GitHub.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {CONTACTS.map((c, i) => (
            <motion.div
              key={c.label}
              variants={ITEM_VARIANTS}
              initial="hidden"
              animate="visible"
              style={{ transitionDelay: `${(i + 1) * 100}ms` }}
              className="rounded-xl border border-border bg-card p-6 text-center hover:shadow-lg transition-all"
            >
              <div
                className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary mb-4"
              >
                {c.icon}
              </div>
              <p className="font-medium text-foreground">{c.label}</p>
              {c.href.startsWith('mailto') ? (
                <a
                  href={c.href}
                  className="mt-2 text-sm text-primary underline underline-offset-4"
                >
                  {c.text}
                </a>
              ) : (
                <a
                  href={c.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 mt-2 text-sm text-primary underline underline-offset-4"
                >
                  {c.text}
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              <p className="mt-3 text-[11px] text-muted-foreground">{c.note}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
