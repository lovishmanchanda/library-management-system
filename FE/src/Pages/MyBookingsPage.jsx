import { useContext, useEffect, useState } from "react"
import api, { getErrorMessage } from "../api/axios"
import { ToastContext } from "../Context/ToastContext"
import PageState from "../Components/PageState"
import BookingCard from "./MyBookings/BookingCard"

const MyBookingsPage = () => {
  const { showToast } = useContext(ToastContext)

  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [tries, setTries] = useState(0)
  const [busyId, setBusyId] = useState("")

  // our own bookings. The resource details come inside each booking
  useEffect(() => {
    const getBookings = async () => {
      try {
        const response = await api.get("/reservations/mine")
        setBookings(response.data.data)
      } catch (error) {
        setError(getErrorMessage(error))
      } finally {
        setLoading(false)
      }
    }
    getBookings()
  }, [tries])

  const handleRetry = () => {
    setLoading(true)
    setError("")
    setTries(tries + 1)
  }

  // the three buttons do the same: send the request, show a short message and load the list again
  const sendAction = async (id, request, successText) => {
    setBusyId(id)
    try {
      await request()
      showToast(successText, "success")
    } catch (error) {
      showToast(getErrorMessage(error), "error")
    } finally {
      setBusyId("")
      setTries(tries + 1)
    }
  }

  // accept or reject the alternative offer. The server checks the seats again when we accept
  const handleAnswerOffer = (id, answer) => {
    sendAction(id, () => api.post("/reservations/" + id + "/offer/" + answer, {}), answer === "accept" ? "Offer accepted" : "Offer rejected")
  }

  // the student chooses to wait: the booking is confirmed automatically if a seat frees up
  const handleJoinWaitlist = (id) => {
    sendAction(id, () => api.post("/reservations/" + id + "/waitlist", {}), "Added to the waitlist")
  }

  // the server checks the owner and the start time
  const handleCancel = (id) => {
    if (window.confirm("Cancel this booking?")) {
      sendAction(id, () => api.delete("/reservations/" + id), "Booking cancelled")
    }
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <p className="text-xs font-semibold uppercase tracking-widest text-brand">Your reservations</p>
      <h1 className="mt-1 text-3xl font-bold">Where your requests stand</h1>
      <p className="mt-2 max-w-2xl text-sm text-muted">
        Follow each request, answer an offer, join the waitlist or cancel a booking.
      </p>

      <div className="mt-8">
        <PageState loading={loading} error={error} empty={bookings.length === 0} emptyMessage="You have no bookings yet." onRetry={handleRetry}>
          <div className="space-y-4">
            {bookings.map((booking) => (
              <BookingCard
                key={booking.id}
                booking={booking}
                busy={busyId === booking.id}
                onAnswerOffer={handleAnswerOffer}
                onJoinWaitlist={handleJoinWaitlist}
                onCancel={handleCancel}
              />
            ))}
          </div>
        </PageState>
      </div>
    </div>
  )
}

export default MyBookingsPage
