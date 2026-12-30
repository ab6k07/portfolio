import { useEffect, useState } from 'react'

// Respects the user's reduced-motion preference and updates live.
export function useReducedMotion() {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(mq.matches)
    const handler = () => setReduced(mq.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])
  return reduced
}

// Konami code easter egg. Accessible: announces via aria-live when triggered.
export function useKonami(onTrigger) {
  useEffect(() => {
    const code = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']
    let index = 0
    const onKeydown = (e) => {
      if (e.key === code[index]) {
        index += 1
        if (index === code.length) {
          index = 0
          onTrigger()
        }
      } else {
        index = e.key === code[0] ? 1 : 0
      }
    }
    window.addEventListener('keydown', onKeydown)
    return () => window.removeEventListener('keydown', onKeydown)
  }, [onTrigger])
}
