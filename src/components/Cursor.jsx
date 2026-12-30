import { useEffect, useState } from 'react'
import { useReducedMotion } from '../lib/motion'

export default function Cursor() {
  const reduced = useReducedMotion()
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [isTouch, setIsTouch] = useState(false)

  useEffect(() => {
    const onMove = (e) => setPos({ x: e.clientX, y: e.clientY })
    const onTouch = () => setIsTouch(true)
    window.addEventListener('mousemove', onMove)
    document.addEventListener('touchstart', onTouch, { passive: true })
    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('touchstart', onTouch)
    }
  }, [])

  if (reduced || isTouch) return null

  return (
    <div
      data-cursor="dot"
      className="fixed left-0 top-0 z-[10000] pointer-events-none h-4 w-4 rounded-full border border-white/60 bg-white shadow-[0_0_8px_rgba(0,0,0,0.25)] translate-x-[-50%] translate-y-[-50%] transition-transform duration-100 ease-out"
      style={{ left: pos.x, top: pos.y }}
      aria-hidden="true"
    />
  )
}
