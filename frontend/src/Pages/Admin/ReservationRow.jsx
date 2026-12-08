import { purposeLabels, statusLabels } from "../../constants/labels"
import { formatDate } from "../../utils/dates"
import Button from "../../Components/Button"

// the seats a booking got, or the seats it asked for while it waits
const getSeatsText = (booking) => {
  if (booking.seats && booking.seats.length > 0) {
    return booking.seats.join(", ")
  }
  if (booking.preferredSeats && booking.preferredSeats.length > 0) {
    return "wish: " + booking.preferredSeats.join(", ")
  }
  return "-"
}

// the alternative offer as short text, for example "offered (Study Room B2) until 14:30"
const getOfferText = (booking) => {
  const offer = booking.offer
  if (!offer) {
    return "-"
  }
  let text = offer.status
  if (offer.resource) {
    text = text + " (" + offer.resource.label + ")"
  }
  if (offer.status === "offered" && offer.expiresAt) {
    text = text + " until " + new Date(offer.expiresAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  }
  return text
}

// one row of the reservations table with the buttons that fit its status
const ReservationRow = ({ booking, busy, onConfirm, onCancel, onNoShow, onDelete }) => {
  let resourceText = booking.resource ? booking.resource.label : "Unknown"
  if (booking.originalResource) {
    resourceText = resourceText + " (moved from " + booking.originalResource.label + ")"
  }

  const waiting = ["pending", "waiting", "unallocated", "waitlisted"].includes(booking.status)
  const canCancel = waiting || booking.status === "confirmed"
  const canNoShow = booking.status === "confirmed" && !booking.checkedIn

  return (
    <tr className="border-t border-line align-top">
      <td className="px-3 py-3 font-medium">{booking.user ? booking.user.name : "Unknown"}</td>
      <td className="px-3 py-3">{resourceText}</td>
      <td className="whitespace-nowrap px-3 py-3">{formatDate(booking.date)}</td>
      <td className="whitespace-nowrap px-3 py-3">
        {booking.startTime} - {booking.endTime}
      </td>
      <td className="px-3 py-3">{purposeLabels[booking.purpose] || booking.purpose || "General study"}</td>
      <td className="px-3 py-3">{booking.groupSize || 1}</td>
      <td className="px-3 py-3">{getSeatsText(booking)}</td>
      <td className="px-3 py-3">{booking.priorityScore === undefined || booking.priorityScore === null ? "-" : booking.priorityScore}</td>
      <td className="px-3 py-3">{statusLabels[booking.status] || booking.status}</td>
      <td className="px-3 py-3 text-muted">{booking.reason || ""}</td>
      <td className="px-3 py-3">{getOfferText(booking)}</td>
      <td className="px-3 py-3">{booking.queuePosition ? "#" + booking.queuePosition : "-"}</td>
      <td className="px-3 py-3">{booking.checkedIn ? "Yes" : "No"}</td>
      <td className="px-3 py-3">
        <div className="flex flex-wrap gap-1.5">
          {waiting && (
            <Button loading={busy} onClick={() => onConfirm(booking.id)} className="px-3! py-1! text-xs!">
              Force confirm
            </Button>
          )}
          {canNoShow && (
            <Button variant="soft" loading={busy} onClick={() => onNoShow(booking.id)} className="px-3! py-1! text-xs!">
              Mark no-show
            </Button>
          )}
          {canCancel && (
            <Button variant="outline" loading={busy} onClick={() => onCancel(booking.id)} className="px-3! py-1! text-xs!">
              Cancel
            </Button>
          )}
          <Button variant="danger" loading={busy} onClick={() => onDelete(booking)} className="px-3! py-1! text-xs!">
            Delete
          </Button>
        </div>
      </td>
    </tr>
  )
}

export default ReservationRow
