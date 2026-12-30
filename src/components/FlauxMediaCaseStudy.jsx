import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ArrowRight, Camera, Layout } from 'lucide-react'

const SERVICES = [
  'Graphic design',
  'Social media marketing',
  'Film and photography',
  'Web development',
  'Performance marketing',
]

const WORKFLOW = [
  { step: 'Discover', desc: 'Understand the brand, audience and goals.' },
  { step: 'Create', desc: 'Design and build assets that capture attention.' },
  { step: 'Refine', desc: 'Test, iterate and polish based on response.' },
  { step: 'Grow', desc: 'Scale what works across channels.' },
]

const SELECTED_WORK = [
  {
    name: 'Stories Bar & Kitchen',
    desc: 'Five reels and ten food and cocktail posters across four outlets.',
  },
  {
    name: 'Madhuram Cafe',
    desc: 'Two reels, customer reactions and a cinematic food edit.',
  },
  {
    name: 'Macaw',
    desc: 'A fast-transition restaurant reel.',
  },
]

const BRANDS = [
  'Stories Brewery & Kitchen',
  'Madhuram Cafe',
  'CNU',
  '101',
  'Global Computers',
  'Macaw',
  'Moai',
  'Stories 2.0',
]

// Play icon inline since 'Play' is not exported by this lucide version
const PlayIcon = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={24}
    height={24}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <polygon points="5 3 19 12 5 21 5 3" />
  </svg>
)

const SOCIALS = [
  { label: 'Instagram', href: 'https://instagram.com/theflauxmedia', icon: Camera },
  { label: 'YouTube', href: 'https://www.youtube.com/@theflauxmedia', icon: PlayIcon },
]

export default function FlauxMediaCaseStudy({ onClose }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-6 md:p-8"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-labelledby="flaux-title"
      >
        <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-sm" onClick={onClose} />
        <motion.div
          tabIndex={-1}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          className="relative w-full max-w-4xl bg-slate-900 border border-slate-700 rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between px-6 py-5 border-b border-slate-700 bg-slate-900/50">
            <div className="flex items-center gap-3">
              <div className="h-9 w-9 rounded-lg bg-accent/10 flex items-center justify-center text-accent font-bold">
                <Layout className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2 id="flaux-title" className="font-bold text-lg tracking-tight">
                  The Flaux Media
                </h2>
                <p className="text-xs text-accent font-medium uppercase tracking-wider">
                  Co-founder, Creative Director &bull; Agency
                </p>
              </div>
            </div>
            <a
              href="https://www.theflauxmedia.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="soft-link text-sm font-medium"
            >
              Visit website <ArrowRight className="h-4 w-4 ml-1" aria-hidden="true" />
            </a>
            <button
              onClick={onClose}
              aria-label="Close case study"
              className="rounded p-2 text-slate-400 hover:text-foreground hover:bg-slate-800 transition-colors"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="px-6 py-6 space-y-8 overflow-y-auto max-h-[65vh]">
            {/* Browser frame preview */}
            <div className="browser-frame">
              <div className="browser-title-bar">
                <div className="browser-controls">
                  <span className="dot red" />
                  <span className="dot yellow" />
                  <span className="dot green" />
                </div>
                <span className="browser-title">theflauxmedia.in</span>
              </div>
              <div className="browser-address-bar">
                <span className="lock">🔒</span>
                <span className="url">https://www.theflauxmedia.in/</span>
              </div>
              <div className="browser-content">
                <div className="preview-hero">
                  <h3 className="preview-title">The Flaux Media</h3>
                  <p className="preview-tagline">We make brands impossible to scroll past.</p>
                </div>
                <div className="preview-grid">
                  <div className="preview-col">
                    <div className="preview-block" />
                    <div className="preview-block" />
                    <div className="preview-block" />
                  </div>
                  <div className="preview-col">
                    <div className="preview-block" />
                    <div className="preview-block" />
                  </div>
                </div>
              </div>
            </div>

            {/* Summary */}
            <div>
              <p className="text-lg text-body leading-relaxed">
                The Flaux Media is a creative and digital marketing agency in South Bengaluru.
                It helps restaurants, cafés and growing brands turn attention into walk-ins,
                orders and enquiries.
              </p>
              <p className="text-sm text-muted mt-2 italic">
                "We make brands impossible to scroll past."
              </p>
            </div>

            {/* Service tags */}
            <div className="flex flex-wrap gap-2">
              {SERVICES.map((s) => (
                <span key={s} className="tech-tag">{s}</span>
              ))}
            </div>

            {/* Expandable case study */}
            <button
              onClick={() => setExpanded(!expanded)}
              className="soft-link text-sm font-medium flex items-center gap-2"
            >
              {expanded ? 'Show less' : 'Show case study'}
              <ArrowRight
                className={`h-4 w-4 transition-transform duration-300 ${expanded ? 'rotate-90' : ''}`}
                aria-hidden="true"
              />
            </button>

            {expanded && (
              <div className="space-y-8 border-t border-slate-800 pt-6">
                {/* Workflow */}
                <div>
                  <h3 className="font-bold text-base text-foreground mb-4">How we work</h3>
                  <div className="relative">
                    <div className="absolute left-3 top-4 bottom-4 w-[1px] bg-slate-700" />
                    {WORKFLOW.map((item, i) => (
                      <div
                        key={item.step}
                        className="flex items-start gap-3 pl-8"
                      >
                        <div className="relative z-10 flex items-center justify-center w-6 h-6 rounded-full bg-secondary text-foreground text-xs font-bold">
                          {i + 1}
                        </div>
                        <div>
                          <div className="font-semibold text-foreground">{item.step}</div>
                          <div className="text-sm text-muted">{item.desc}</div>
                        </div>
                        {i < WORKFLOW.length - 1 && (
                          <div className="absolute -left-2.5 top-5 w-2 h-2 rounded-full bg-accent" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Selected work */}
                <div>
                  <h3 className="font-bold text-base text-foreground mb-4">Selected work</h3>
                  <ul className="space-y-3 list-disc pl-5 text-body">
                    {SELECTED_WORK.map((w) => (
                      <li key={w.name} className="leading-relaxed">
                        <span className="text-foreground font-medium">{w.name}:</span>{' '}
                        {w.desc}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Brands */}
                <div>
                  <h3 className="font-bold text-base text-foreground mb-4">Brands we've worked with</h3>
                  <div className="flex flex-wrap gap-3">
                    {BRANDS.map((b) => (
                      <span
                        key={b}
                        className="text-sm text-muted bg-slate-800 rounded px-3 py-1.5 border border-slate-700"
                      >
                        {b}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Social */}
                <div>
                  <h3 className="font-bold text-base text-foreground mb-4">Follow</h3>
                  <div className="flex gap-4">
                    {SOCIALS.map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 soft-link text-sm font-medium"
                      >
                        <s.icon className="h-4 w-4" aria-hidden="true" />
                        {s.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
