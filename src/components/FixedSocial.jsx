import { ExternalLink, AtSign } from 'lucide-react'
import { cn } from '../lib/utils'

const SOCIALS = [
  { href: 'https://github.com/ab6k07', icon: ExternalLink, label: 'GitHub' },
  { href: 'mailto:abhishekrmaurya0728@gmail.com', icon: AtSign, label: 'Email' },
]

export default function FixedSocial() {
  return (
    <div className="hidden md:flex flex-col items-center justify-between h-[60vh] top-1/2 -translate-y-1/2 left-6 z-30">
      <div className="flex flex-col gap-4">
        {SOCIALS.map((s) => (
          <a
            key={s.label}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              'w-8 h-8 rounded flex items-center justify-center transition-colors',
              s.label === 'Email'
                ? 'border border-primary/30 bg-primary text-primary-foreground'
                : 'border border-border/50 bg-secondary text-muted-foreground hover:text-primary hover:border-primary',
            )}
            aria-label={s.label}
          >
            <s.icon className="h-4 w-4" aria-hidden="true" />
          </a>
        ))}
      </div>
    </div>
  )
}
