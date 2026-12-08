import { useEffect, useState } from "react"
import api, { getErrorMessage } from "../../api/axios"
import { statusLabels } from "../../constants/labels"
import { formatDate } from "../../utils/dates"
import PageState from "../../Components/PageState"

// the bookings of one user, the newest first
const UserHistory = ({ userId }) => {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [tries, setTries] = useState(0)

  useEffect(() => {
    const getBookings = async () => {
      try {
        // there is no route for the bookings of one user, so we take all and keep the ones of this user
        const response = await api.get("/admin/reservations")
        const ownBookings = response.data.data.filter((booking) => booking.user && booking.user.id === userId)
        ownBookings.sort((a, b) => (b.date + " " + b.startTime).localeCompare(a.date + " " + a.startTime))
        setBookings(ownBookings)
      } catch (error) {
        setError(getErrorMessage(error))
      } finally {
        setLoading(false)
      }
    }
    getBookings()
  }, [userId, tries])

  const handleRetry = () => {
    setLoading(true)
    setError("")
    setTries(tries + 1)
  }

  return (
    <PageState loading={loading} error={error} empty={bookings.length === 0} emptyMessage="No bookings for this user yet." onRetry={handleRetry}>
      <div className="overflow-x-auto rounded-2xl border border-line bg-white">
        <table className="w-full min-w-120 text-left text-sm">
          <thead className="bg-cream text-xs uppercase text-muted">
            <tr>
              <th className="px-3 py-3">Resource</th>
              <th className="px-3 py-3">Date</th>
              <th className="px-3 py-3">Time</th>
              <th className="px-3 py-3">Status</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking) => (
              <tr key={booking.id} className="border-t border-line">
                <td className="px-3 py-3 font-medium">{booking.resource ? booking.resource.label : "Unknown"}</td>
                <td className="px-3 py-3">{formatDate(booking.date)}</td>
                <td className="px-3 py-3">
                  {booking.startTime} - {booking.endTime}
                </td>
                <td className="px-3 py-3">{statusLabels[booking.status] || booking.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </PageState>
  )
}

export default UserHistory
