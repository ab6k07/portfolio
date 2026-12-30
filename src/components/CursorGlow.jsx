import { useEffect, useState } from 'react'

// Subtle cursor glow that follows the mouse.
// Desktop only, never blocks clicks (pointer-events-none).
export default function CursorGlow() {
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [isTouch, setIsTouch] = useState(false)

  useEffect(() => {
    const onMove = (e) => setPos({ x: `${e.clientX}px`, y: `${e.clientY}px` })
    const onTouch = () => setIsTouch(true)
    window.addEventListener('mousemove', onMove)
    document.addEventListener('touchstart', onTouch, { passive: true })
    return () => {
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('touchstart', onTouch)
    }
  }, [])

  if (isTouch) return null

  return (
    <div
      className="cursor-glow"
      style={{ '--x': pos.x, '--y': pos.y }}
      aria-hidden="true"
    />
  )
}
