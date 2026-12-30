import { useState } from 'react'
import { AtSign } from 'lucide-react'

const EMAIL = 'abhishekrmaurya0728@gmail.com'

export default function Contact() {
  const [status, setStatus] = useState(null)
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })

  const handleChange = (key) => (e) => setFormData((p) => ({ ...p, [key]: e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    setStatus('error')
    setTimeout(() => setStatus(null), 3000)
  }

  return (
    <section id="contact" className="relative">
      <div className="section-head mb-3">
        <h2>Contact</h2>
        <p>
          Open to software engineering internship opportunities. Reach out via
          email, LinkedIn or GitHub.
        </p>
      </div>

      <form onSubmit={submit} className="text-left max-w-md space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium mb-1 text-muted uppercase tracking-wider">
              Name
            </label>
            <input
              id="name"
              name="name"
              required
              value={formData.name}
              onChange={handleChange('name')}
              className="w-full rounded border border-border bg-transparent px-3 py-2 text-sm focus:border-accent focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium mb-1 text-muted uppercase tracking-wider">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange('email')}
              className="w-full rounded border border-border bg-transparent px-3 py-2 text-sm focus:border-accent focus:outline-none"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-medium mb-1 text-muted uppercase tracking-wider">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            required
            value={formData.message}
            onChange={handleChange('message')}
            rows="4"
            className="w-full rounded border border-border bg-transparent px-3 py-2 text-sm focus:border-accent focus:outline-none"
          />
        </div>
        <button
          type="submit"
          className="rounded border border-accent bg-accent text-accent-foreground text-sm font-medium py-2 px-4 hover:bg-accent/90 transition-colors"
        >
          Send message
        </button>
        {status === 'error' && (
          <p className="text-xs text-red-400 text-center">
            The contact form is not configured yet — please email me directly
            instead.
          </p>
        )}
      </form>

      <div className="mt-4 flex items-center gap-2">
        <AtSign className="h-5 w-5 text-accent" aria-hidden="true" />
        <span className="text-lg font-bold text-foreground">{EMAIL}</span>
      </div>
    </section>
  )
}
