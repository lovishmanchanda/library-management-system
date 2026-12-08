import { Link } from "react-router-dom"
import { formatDate } from "../../utils/dates"
import Icon from "../../Components/Icon"

// the next booking of the user, or the text "No active reservation"
const NextBookingBar = ({ booking, loading, error }) => {
  if (loading) {
    return <div className="rounded-2xl border border-line bg-white px-5 py-4 text-sm text-muted">Loading your bookings...</div>
  }

  if (error) {
    return <div className="rounded-2xl border border-line bg-white px-5 py-4 text-sm text-danger">{error}</div>
  }

  if (!booking) {
    return (
      <div className="rounded-2xl border border-line bg-white px-5 py-4 text-center text-xs font-bold uppercase tracking-widest text-brand">
        No active reservation
      </div>
    )
  }

  return (
    <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-line bg-white px-5 py-4">
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blush text-brand">
        <Icon name="calendar" size={20} />
      </span>
      <div className="min-w-32 flex-1">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">Your next booking</p>
        <p className="font-semibold">{booking.resource ? booking.resource.label : "Room"}</p>
      </div>
      <div className="min-w-32 flex-1">
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">Time window</p>
        <p className="font-semibold">
          {booking.startTime} - {booking.endTime}, {formatDate(booking.date)}
        </p>
      </div>
      <Link
        to="/my-bookings"
        aria-label="View my bookings"
        className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-white hover:bg-brand-dark"
      >
        →
      </Link>
    </div>
  )
}

export default NextBookingBar
