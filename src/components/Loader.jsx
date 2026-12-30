import { useEffect, useState } from 'react'

export default function Loader() {
  const [show, setShow] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setShow(false), 1800)
    return () => clearTimeout(timer)
  }, [])

  if (!show) return null

  return (
    <div className="loader">
      <div className="logo">AM</div>
      <div className="bar" />
    </div>
  )
}
