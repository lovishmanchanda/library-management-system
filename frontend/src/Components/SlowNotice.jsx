import { useEffect, useState } from "react"

// shown only when loading takes long (the free server sleeps and needs time to wake up)
const SlowNotice = () => {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setShow(true), 4000)
    return () => clearTimeout(timer)
  }, [])

  if (!show) {
    return null
  }
  return <p className="text-xs text-muted">Waking the server up, this can take up to 30 seconds...</p>
}

export default SlowNotice
