import { useState, useEffect, useRef, useCallback } from 'react'
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'

const GithubIcon = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 16 16"
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-1.15-1.23-.24-.4-.42-.79-.51-1.01-.1-.19-.15-.49.02-.63.43-.03.81.28.84.58.06.34.22 1.06.84 1.48 1.49 2.2 3.27 1.56 3.27 1.56.94 1.44 1.99 1.03 2.47.63.24-.49.61-1.01 1.1-1.21-1.28-.29-2.16-.79-2.16-2.41 0-.53.19-1.02.51-1.38-.05-.13-.22-.64.02-1.34 0 0 .42-.13 1.37 1.52a4.3 4.3 0 0 1 1.18-.37 4.3 4.3 0 0 1 1.18.37c.95-1.65 1.37-1.52 1.37-1.52.24.7.07 1.21.02 1.34.32.36.51.85.51 1.38 0 1.62-.88 2.12-2.16 2.41.17.19.35.56.35 1 0 .72 0 1.41-.01 1.64-.01.22.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8"
    />
  </svg>
)

const LinkedinIcon = ({ className }) => (
  <svg
    className={className}
    viewBox="0 0 16 16"
    fill="currentColor"
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      d="M1.175 0h3.667C5.08 0 5.6.514 5.6 1.146v13.708c0 .632-.52 1.146-1.158 1.146H1.175C.526 14.854 0 14.34 0 13.708V1.146C0 .514.526 0 1.175 0zm4.943 7.304c-.764 0-1.225-.59-1.225-1.34v-1.216h2.003v-2.48H4.971v-2.3c0-.143 0-.286.014-.424.013-.14.032-.3.077-.428.067-.17.18-.34.37-.46.133-.086.29-.166.457-.248.23-.113.48-.225.75-.328.27-.104.54-.198.82-.282l.001-.125V1.146c0-.632.52-1.146 1.158-1.146H6.95c.636 0 1.158.514 1.158 1.146v11.11c0 .632-.522 1.146-1.158 1.146H4.943zM14.65 1.146c0-.632-.52-1.146-1.158-1.146H8.518c-.636 0-1.158.514-1.158 1.146v11.11c0 .632.522 1.146 1.158 1.146h4.973c.636 0 1.158-.514 1.158-1.146V1.146zm-1.395 11.11h-.001v-3.46c0-.637-.44-1.11-1.072-1.11-1.005 0-1.183.628-1.183 1.26v2.52h-.001v-2.52c0-.632-.52-1.146-1.158-1.146H6.95v-2.48h2.002v1.248c0 .748.44 1.233 1.174 1.233.736 0 1.21-.487 1.21-1.16v-1.27h-.001l-.001-.006V1.146z"
    />
  </svg>
)

const LINKS = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
]

const SOCIALS = [
  { href: 'https://github.com/ab6k07', icon: FiGithub, label: 'GitHub' },
  { href: 'mailto:abhishekrmaurya0728@gmail.com', icon: FiMail, label: 'Email' },
  { href: 'https://linkedin.com/in/abhishek-maurya-9201b52b4', icon: FiLinkedin, label: 'LinkedIn' },
]

export default function LeftColumn() {
  const [activeSection, setActiveSection] = useState('about')
  const raf = useRef(null)

  const onScroll = useCallback(() => {
    if (raf.current) return
    raf.current = requestAnimationFrame(() => {
      const threshold = window.innerHeight * 0.4
      let current = null

      // Find the section that contains the threshold line (40% from top)
      for (const { id } of LINKS) {
        const el = document.getElementById(id)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= threshold && rect.bottom > threshold) {
          current = id
          break
        }
      }

      // Fallback: last section whose top is above the threshold
      if (!current) {
        for (let i = LINKS.length - 1; i >= 0; i--) {
          const el = document.getElementById(LINKS[i].id)
          if (!el) continue
          const rect = el.getBoundingClientRect()
          if (rect.top <= threshold) {
            current = LINKS[i].id
            break
          }
        }
      }

      // At the bottom of the page, activate the last section
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 50
      if (atBottom) {
        current = LINKS[LINKS.length - 1].id
      }

      if (current) setActiveSection(current)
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
        {SOCIALS.map((s) => {
          const Icon = s.icon
          return (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
              aria-label={s.label}
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
            </a>
          )
        })}
      </div>
    </aside>
  )
}
