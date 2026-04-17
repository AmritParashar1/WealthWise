import { useState, useEffect, useRef } from 'react'

export default function AnimatedCounter({ value, duration = 1000, prefix = '', suffix = '', className = '' }) {
  const [display, setDisplay] = useState(0)
  const prevValue = useRef(0)
  const frameRef = useRef(null)

  useEffect(() => {
    const start = prevValue.current
    const end = value
    const startTime = performance.now()

    function animate(now) {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      const current = Math.round(start + (end - start) * eased)
      setDisplay(current)

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(animate)
      } else {
        prevValue.current = end
      }
    }

    frameRef.current = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frameRef.current)
  }, [value, duration])

  const formatted = new Intl.NumberFormat('en-IN').format(Math.abs(display))

  return (
    <span className={`text-mono ${className}`}>
      {prefix}{value < 0 && display !== 0 ? '-' : ''}{formatted}{suffix}
    </span>
  )
}
