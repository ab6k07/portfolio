import { cn } from '../lib/utils'

const EMAIL = 'abhishekrmaurya0728@gmail.com'

export default function VerticalEmail() {
  return (
    <a
      href={`mailto:${EMAIL}`}
      className={cn(
        'fixed right-0 top-1/2 -translate-y-1/2 lg:block hidden',
        'z-20 flex flex-col items-end',
        'transform-origin-right rotate-90 transition-transform duration-300 ease-out text-muted-foreground hover:text-teal',
        'hover:-translate-y-1',
        'pointer-events-auto',
      )}
      aria-label="Send email"
      title={`Email ${EMAIL}`}
    >
      <span className="font-mono text-xs text-muted-foreground underline underline-offset-4">
        {EMAIL}
      </span>
      <span
        className={cn(
          'mt-1 h-0.5 w-12 border-b border-teal transition-all duration-300',
          'hover:w-full',
        )}
        aria-hidden="true"
      />
    </a>
  )
}
