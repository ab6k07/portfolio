import { cn } from '../lib/utils'

export default function SectionTitle({ number, title, className }) {
  return (
    <div
      className={cn(
        'flex items-baseline gap-2 mb-8',
        className,
      )}
    >
      <span
        className="inline-flex items-center justify-center min-w-[1.75rem] h-6 rounded-sm border border-border bg-secondary px-1 text-teal text-[11px] font-bold uppercase tracking-wider"
        aria-hidden="true"
      >
        {String(number).padStart(2, '0')}
      </span>
      <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-foreground">
        {title}
      </h2>
      <div className="flex-1 border-b border-border" />
    </div>
  )
}
