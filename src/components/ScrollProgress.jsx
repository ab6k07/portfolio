import { useEffect, useState } from 'react'

export default function ScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const winScroll =
        document.body.scrollTop || document.documentElement.scrollTop
      const height =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight
      setProgress(height ? winScroll / height : 0)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div className="fixed top-0 left-0 z-[100] h-1 w-full bg-secondary">
      <span
        className="block h-full w-0 bg-gradient-to-r from-primary via-fuchsia-500 to-cyan-500 glow"
        style={{ width: `${Math.round(progress * 1000) / 10}%` }}
        aria-hidden="true"
      />
    </div>
  )
}
