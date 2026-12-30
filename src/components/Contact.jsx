import { useState } from 'react'
import { motion } from 'framer-motion'
import { Copy, ArrowRight } from 'lucide-react'
import { cn } from '../lib/utils'

const EMAIL = 'abhishekrmaurya0728@gmail.com'

// TODO: Replace with your Formspree or Web3Forms endpoint.
// Formspree: https://formspree.io/f/YOUR_FORM_ID
// Web3Forms: https://api.web3forms.com/submit (add your access_key in the body)
const FORM_ENDPOINT = ''

export default function Contact() {
  const [status, setStatus] = useState(null) // 'sending' | 'success' | 'error' | null
  const [copied, setCopied] = useState(false)
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })

  const handleChange = (key) => (e) => setFormData((p) => ({ ...p, [key]: e.target.value }))

  const copyEmail = () => {
    navigator.clipboard.writeText(EMAIL)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!isValidEmail(formData.email)) {
      setStatus('error')
      setTimeout(() => setStatus(null), 4000)
      return
    }

    if (!FORM_ENDPOINT) {
      setStatus('error')
      setTimeout(() => setStatus(null), 4000)
      return
    }

    setStatus('sending')

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        body: JSON.stringify(formData),
        headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
      })

      if (response.ok) {
        setStatus('success')
        setFormData({ name: '', email: '', message: '' })
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }

    setTimeout(() => setStatus(null), 5000)
  }

  return (
    <section id="contact" className="relative">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        className="max-w-md"
      >
        <div className="section-head mb-6">
          <h2>Let's work together</h2>
          <p className="text-lg text-body leading-relaxed">
            I'm looking for software engineering internships. If you have a
            role, a project or just a question, my inbox is open.
          </p>
        </div>

        {/* Email as main action with Copy button */}
        <div className="flex items-center gap-3 mb-10">
          <span className="text-lg font-bold text-foreground">{EMAIL}</span>
          <button
            onClick={copyEmail}
            className={cn(
              'px-3 py-1.5 rounded text-xs font-medium transition-all duration-300',
              copied
                ? 'bg-accent text-accent-foreground'
                : 'bg-slate-800 text-muted hover:text-foreground hover:bg-slate-700'
            )}
          >
            <Copy className="h-3.5 w-3.5 mr-1.5" aria-hidden="true" />
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs font-medium mb-1.5 text-muted uppercase tracking-wider">
              Name
            </label>
            <input
              id="name"
              name="name"
              required
              value={formData.name}
              onChange={handleChange('name')}
              className="w-full rounded px-3 py-2.5 text-sm bg-slate-800/50 border-b border-slate-700 focus:border-accent focus:ring-0 outline-none transition-all duration-300 placeholder:text-slate-600"
              placeholder="Your name"
            />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1.5 text-muted uppercase tracking-wider">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange('email')}
              className="w-full rounded px-3 py-2.5 text-sm bg-slate-800/50 border-b border-slate-700 focus:border-accent focus:ring-0 outline-none transition-all duration-300 placeholder:text-slate-600"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1.5 text-muted uppercase tracking-wider">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              required
              value={formData.message}
              onChange={handleChange('message')}
              rows="4"
              className="w-full rounded px-3 py-2.5 text-sm bg-slate-800/50 border-b border-slate-700 focus:border-accent focus:ring-0 outline-none transition-all duration-300 placeholder:text-slate-600"
              placeholder="What would you like to discuss?"
            />
          </div>

          <button
            type="submit"
            disabled={status === 'sending'}
            className={cn(
              'group w-full rounded bg-accent text-accent-foreground text-sm font-medium py-3 px-4 flex items-center justify-center gap-2',
              'hover:bg-accent/90 hover:-translate-y-0.5 transition-all duration-300',
              'disabled:opacity-70 disabled:cursor-not-allowed'
            )}
          >
            {status === 'sending' ? 'Sending…' : 'Send message'}
            <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" aria-hidden="true" />
          </button>

          {status === 'success' && (
            <p className="text-xs text-accent text-center font-medium">
              Message sent. I'll get back to you soon.
            </p>
          )}
          {status === 'error' && (
            <p className="text-xs text-red-400 text-center font-medium">
              Something went wrong. Please email me directly instead.
            </p>
          )}
        </form>

        {/* View resume */}
        <a
          href="/abhishek-maurya-resume.pdf"
          download
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 mt-10 text-sm font-medium text-foreground hover:text-accent transition-colors group"
        >
          View resume
          <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
        </a>
      </motion.div>
    </section>
  )
}
