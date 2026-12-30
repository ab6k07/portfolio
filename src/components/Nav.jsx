import { useState, useEffect, useRef, useCallback } from 'react'
import { cn } from '../lib/utils'

const LINKS = [
  { id: 'about', label: 'About', number: '01' },
  { id: 'experience', label: 'Experience', number: '02' },
  { id: 'projects', label: 'Projects', number: '03' },
  { id: 'education', label: 'Education', number: '04' },
  { id: 'contact', label: 'Contact', number: '05' },
]

export default function Nav() {
  const [active, setActive] = useState('hero')
  const [scrolled, setScrolled] = useState(false)
  const [direction, setDirection] = useState('up')
  const lastY = useRef(0)
  const [open, setOpen] = useState(false)
  const raf = useRef(null)

  const onScroll = useCallback(() => {
    if (raf.current) return
    raf.current = requestAnimationFrame(() => {
      const y = window.scrollY
      setDirection(y > lastY.current ? 'down' : 'up')
      lastY.current = y
      setScrolled(y > 0)

      let current = 'hero'
      for (const { id } of LINKS) {
        const el = document.getElementById(id)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= 80 && rect.bottom > 80) {
            current = id
          }
        }
      }
      setActive(current)
      raf.current = null
    })
  }, [])

  useEffect(() => {
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (raf.current) cancelAnimationFrame(raf.current)
    }
  }, [onScroll])

  const hidden = scrolled && direction === 'down'

  return (
    <>
      <nav
        className={cn(
          'fixed top-0 left-0 right-0 z-40 px-6 py-3 transition-transform duration-300 ease-out',
          hidden ? '-translate-y-full' : 'translate-y-0',
        )}
      >
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div
            className="flex items-center gap-2"
            data-cursor-hover
            aria-label="Home"
          >
            <span className="font-mono font-bold text-xs tracking-wider text-primary">am</span>
            <span className="font-semibold text-sm tracking-tight">Abhishek Maurya</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-xs font-mono font-bold tracking-wider uppercase">
            {LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setOpen(false)}
                className={cn(
                  'transition-colors',
                  active === link.id ? 'text-primary' : 'text-muted-foreground',
                )}
                aria-current={active === link.id ? 'page' : undefined}
              >
                {link.number} {link.label}
              </a>
            ))}
          </div>
          <div className="hidden md:flex items-center gap-3">
            <a
              href="/abhishek-maurya-resume.pdf"
              download
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline text-xs px-4 py-2"
              aria-label="Download resume"
            >
              Resume
            </a>
          </div>
        </div>
      </nav>

      {open && (
        <div className="md:hidden fixed inset-0 z-50 bg-background/95 backdrop-blur-sm px-6 py-6">
          <button
            onClick={() => setOpen(false)}
            className="text-right mb-6 text-xs font-mono font-bold tracking-wider uppercase text-muted-foreground hover:text-primary"
            aria-label="Close menu"
          >
            close
          </button>
          {LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={() => setOpen(false)}
              className={cn(
                'block py-3 text-lg font-bold transition-colors border-b border-border/50',
                active === link.id ? 'text-primary' : 'text-foreground',
              )}
              aria-current={active === link.id ? 'page' : undefined}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </>
  )
}
