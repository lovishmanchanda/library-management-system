import { useEffect, useRef, useState } from "react"

// a number that counts up to its value the first time it is seen, and moves smoothly when the value changes
const CountUp = ({ value, decimals = 0 }) => {
  const ref = useRef(null)
  const current = useRef(0)
  const [shown, setShown] = useState(0)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        setStarted(true)
        observer.disconnect()
      }
    })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!started) {
      return
    }
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const duration = reduceMotion ? 1 : 800
    const from = current.current
    const startTime = performance.now()
    let frame

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      current.current = from + (value - from) * eased
      setShown(current.current)
      if (progress < 1) {
        frame = requestAnimationFrame(step)
      }
    }
    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [started, value])

  return <span ref={ref}>{shown.toFixed(decimals)}</span>
}

export default CountUp
