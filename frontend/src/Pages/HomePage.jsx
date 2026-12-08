import { useContext, useEffect, useState } from "react"
import api, { getErrorMessage } from "../api/axios"
import { AuthContext } from "../Context/AuthContext"
import { getToday } from "../utils/dates"
import HeroSection from "./Home/HeroSection"
import StatsStrip from "./Home/StatsStrip"
import HelpDeskSection from "./Home/HelpDeskSection"
import BentoSection from "./Home/BentoSection"
import PrioritySimulator from "./Home/PrioritySimulator"
import RoomsSection from "./Home/RoomsSection"
import BehindTheDesk from "./Home/BehindTheDesk"
import ContactModal from "./Home/ContactModal"

// the first booking that has not ended yet (cancelled and finished bookings do not count)
const getNextBooking = (bookings) => {
  const today = getToday()
  const now = new Date()
  const time = String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0")

  const active = bookings.filter((booking) => {
    if (["cancelled", "completed", "no_show"].includes(booking.status)) {
      return false
    }
    if (booking.date > today) {
      return true
    }
    return booking.date === today && booking.endTime >= time
  })

  active.sort((a, b) => (a.date + " " + a.startTime).localeCompare(b.date + " " + b.startTime))
  return active.length > 0 ? active[0] : null
}

const HomePage = () => {
  const { user } = useContext(AuthContext)
  const loggedIn = user !== null

  const [nextBooking, setNextBooking] = useState(null)
  const [seatCount, setSeatCount] = useState(0)
  const [priorityScore, setPriorityScore] = useState(0)
  const [strikes, setStrikes] = useState(0)
  const [loading, setLoading] = useState(loggedIn)
  const [error, setError] = useState("")
  const [contactOpen, setContactOpen] = useState(false)

  // the numbers of the hero are only loaded for a logged in user
  useEffect(() => {
    if (!loggedIn) {
      return
    }
    const getHomeData = async () => {
      try {
        const [bookings, resources, profile] = await Promise.all([
          api.get("/reservations/mine"),
          api.get("/resources"),
          api.get("/auth/me"),
        ])
        setNextBooking(getNextBooking(bookings.data.data))

        let seats = 0
        resources.data.data.forEach((resource) => {
          if (resource.active !== false) {
            seats = seats + resource.capacity
          }
        })
        setSeatCount(seats)

        const priority = profile.data.data.priority || { roleScore: 0, reliabilityScore: 0 }
        setPriorityScore(priority.roleScore + priority.reliabilityScore)
        setStrikes(profile.data.data.noShowCount || 0)
      } catch (error) {
        setError(getErrorMessage(error))
      } finally {
        setLoading(false)
      }
    }
    getHomeData()
  }, [loggedIn])

  return (
    <div>
      <HeroSection nextBooking={nextBooking} loading={loading} error={error} />
      {loggedIn && !loading && !error && <StatsStrip seatCount={seatCount} priorityScore={priorityScore} strikes={strikes} />}
      <HelpDeskSection onOpen={() => setContactOpen(true)} />
      <BentoSection />
      <PrioritySimulator />
      <RoomsSection />
      <BehindTheDesk />
      {contactOpen && <ContactModal onClose={() => setContactOpen(false)} />}
    </div>
  )
}

export default HomePage
