import { useCallback, useEffect, useRef } from 'react'
import { cn } from '../lib/utils'

// Pulls the button slightly under the cursor on hover (desktop only feel).
export default function MagneticButton({ children, className = '', ...props }) {
  const ref = useRef(null)

  const onMouseMove = useCallback((e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const tx = (e.clientX - rect.left - rect.width / 2) * 0.35
    const ty = (e.clientY - rect.top - rect.height / 2) * 0.35
    el.style.transform = `translate(${tx}px, ${ty}px)`
  }, [])

  const onMouseLeave = useCallback(() => {
    const el = ref.current
    if (!el) return
    el.style.transform = ''
  }, [])

  useEffect(() => {
    const el = ref.current
    el.addEventListener('mousemove', onMouseMove)
    el.addEventListener('mouseleave', onMouseLeave)
    return () => {
      el.removeEventListener('mousemove', onMouseMove)
      el.removeEventListener('mouseleave', onMouseLeave)
    }
  }, [onMouseMove, onMouseLeave])

  return (
    <button
      ref={ref}
      data-cursor-hover
      className={cn(
        'relative inline-flex items-center justify-center rounded-xl px-7 py-3.5 font-medium transition-transform duration-200 ease-out outline-none select-none',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}
