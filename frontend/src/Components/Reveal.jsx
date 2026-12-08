import { useEffect, useRef, useState } from "react"

// where the content starts before it moves to its place
const startPositions = {
  up: "translate-y-6",
  left: "-translate-x-5",
  right: "translate-x-5",
  none: "",
}

// the content fades in and moves into place the first time it comes into view
const Reveal = ({ children, from = "up", delay = 0, className = "" }) => {
  const ref = useRef(null)
  const [visible, setVisible] = useState(!("IntersectionObserver" in window))

  useEffect(() => {
    if (visible) {
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [visible])

  return (
    <div
      ref={ref}
      style={{ transitionDelay: delay + "ms" }}
      className={
        "transition duration-700 ease-out motion-reduce:translate-x-0 motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none " +
        (visible ? "translate-x-0 translate-y-0 opacity-100 " : "opacity-0 " + startPositions[from] + " ") +
        className
      }
    >
      {children}
    </div>
  )
}

export default Reveal
