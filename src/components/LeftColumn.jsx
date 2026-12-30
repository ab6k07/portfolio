import { useState, useEffect, useRef, useCallback } from 'react'
import { ExternalLink, AtSign } from 'lucide-react'

const LINKS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

const SOCIALS = [
  { href: 'https://github.com/ab6k07', icon: ExternalLink, label: 'GitHub' },
  { href: 'mailto:abhishekrmaurya0728@gmail.com', icon: AtSign, label: 'Email' },
  { href: 'https://linkedin.com/in/abhishek-maurya-9201b52b4', icon: ExternalLink, label: 'LinkedIn' },
]

export default function LeftColumn() {
  const [activeSection, setActiveSection] = useState('about')
  const raf = useRef(null)

  const onScroll = useCallback(() => {
    if (raf.current) return
    raf.current = requestAnimationFrame(() => {
      const threshold = window.innerHeight * 0.4
      let current = LINKS[0].id

      for (const { id } of LINKS) {
        const el = document.getElementById(id)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= threshold) {
          current = id
        }
      }

      // At the bottom of the page, activate the last section
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 50
      if (atBottom) {
        current = LINKS[LINKS.length - 1].id
      }

      setActiveSection(current)
      raf.current = null
    })
  }, [])

  useEffect(() => {
    window.addEventListener('scroll', onScroll, { capture: true, passive: true })
    onScroll()
    return () => {
      window.removeEventListener('scroll', onScroll, { capture: true })
      if (raf.current) cancelAnimationFrame(raf.current)
    }
  }, [onScroll])

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <aside className="left-col">
      <div className="flex flex-col gap-2">
        <div className="name">Abhishek Maurya</div>
        <div className="title">Cloud & Full-Stack Developer</div>
        <div className="tagline">
          Final-year B.Tech CSE (Cloud Computing) student and startup
          co-founder. I build production web applications with React,
          Node.js and REST APIs.
        </div>
      </div>

      <nav className="nav-list">
        {LINKS.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            onClick={(e) => {
              e.preventDefault()
              scrollTo(link.id)
            }}
            className={activeSection === link.id ? 'nav-item active' : 'nav-item'}
          >
            <span className="line" />
            {link.label}
          </a>
        ))}
      </nav>

      <div className="socials">
        {SOCIALS.map((s) => (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
            aria-label={s.label}
          >
            <s.icon className="h-5 w-5" aria-hidden="true" />
          </a>
        ))}
      </div>
    </aside>
  )
}
