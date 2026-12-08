import { purposeLabels, statusLabels } from "../../constants/labels"
import { formatDate } from "../../utils/dates"
import { getGroupText, getStatusHelp, getTimeStatus } from "../../utils/reservations"
import Card from "../../Components/Card"
import Icon from "../../Components/Icon"
import Badge from "../../Components/Badge"
import Button from "../../Components/Button"
import OfferBox from "./OfferBox"

const statusTones = {
  confirmed: "brand",
  pending: "peach",
  waitlisted: "peach",
  unallocated: "danger",
  cancelled: "muted",
  completed: "muted",
  no_show: "danger",
}

// one booking of the user, with the buttons that fit its status
const BookingCard = ({ booking, busy, onAnswerOffer, onJoinWaitlist, onCancel }) => {
  const resourceName = booking.resource ? booking.resource.label : "Unknown resource"

  // the time status (upcoming, active, completed) is only shown for bookings that are still alive
  let timeStatus = getTimeStatus(booking)
  if (["cancelled", "completed", "no_show", "bumped"].includes(booking.status)) {
    timeStatus = ""
  }

  // only the person who made the booking can cancel it, and only before it starts
  const canCancel =
    booking.isRequester && ["pending", "unallocated", "waitlisted", "confirmed"].includes(booking.status) && timeStatus === "Upcoming"

  const hasOpenOffer =
    booking.isRequester &&
    booking.status === "unallocated" &&
    booking.offer &&
    booking.offer.status === "offered" &&
    booking.offer.resource

  // a request without an open offer can join the waitlist. This is always the student's own choice
  const canJoinWaitlist =
    booking.isRequester &&
    booking.status === "unallocated" &&
    timeStatus === "Upcoming" &&
    (!booking.offer || booking.offer.status !== "offered")

  const help = getStatusHelp(booking, timeStatus)
  const hasWish = booking.preferredSeats && booking.preferredSeats.length > 0

  return (
    <Card>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-bold">{resourceName}</h3>
          <p className="mt-1 flex items-center gap-2 text-sm text-muted">
            <Icon name="calendar" size={16} />
            {formatDate(booking.date)} · {booking.startTime} - {booking.endTime}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge tone={statusTones[booking.status] || "muted"}>{statusLabels[booking.status] || booking.status}</Badge>
          {timeStatus && <Badge tone="muted">{timeStatus}</Badge>}
        </div>
      </div>

      <p className="mt-3 flex items-center gap-2 text-sm">
        <Icon name="book" size={16} className="text-brand" />
        <span>
          <strong>Purpose:</strong> {purposeLabels[booking.purpose] || booking.purpose}
        </span>
      </p>
      <p className="mt-1 flex items-center gap-2 text-sm">
        <Icon name="users" size={16} className="text-brand" />
        <span>
          <strong>Seats for:</strong> {getGroupText(booking)}
        </span>
      </p>
      {help && <p className="mt-2 text-sm text-muted">{help}</p>}
      {booking.reason && (
        <p className="mt-1 text-sm">
          <strong>Reason:</strong> {booking.reason}
        </p>
      )}

      {booking.isRequester === false && (
        <p className="mt-2 text-sm font-semibold">
          You are a member of this group. Booked by {booking.requester ? booking.requester.name : "another student"}.
        </p>
      )}
      {booking.status === "waitlisted" && booking.queuePosition && (
        <p className="mt-2 text-sm font-semibold">Position {booking.queuePosition} in the queue.</p>
      )}
      {booking.originalResource && (
        <p className="mt-2 text-sm font-semibold">Moved from {booking.originalResource.label} (you accepted the offer).</p>
      )}
      {booking.status === "confirmed" && booking.seats && booking.seats.length > 0 && (
        <div className="mt-2 text-sm">
          <p className="flex items-center gap-2 font-semibold">
            <Icon name="chair" size={16} className="text-brand" />
            Your seats: {booking.seats.join(", ")}
          </p>
          {hasWish && booking.preferredSeats.join() !== booking.seats.join() && (
            <p className="text-muted">
              You asked for {booking.preferredSeats.join(", ")}. Some of these seats were taken, so you got the nearest
              free seats.
            </p>
          )}
        </div>
      )}
      {hasWish && ["pending", "unallocated", "waitlisted"].includes(booking.status) && (
        <p className="mt-2 text-sm text-muted">
          Seats you asked for: {booking.preferredSeats.join(", ")} (only a wish until the request is allocated)
        </p>
      )}

      {hasOpenOffer && <OfferBox booking={booking} busy={busy} onAnswer={onAnswerOffer} />}

      {(canJoinWaitlist || canCancel) && (
        <div className="mt-4 flex flex-wrap gap-2">
          {canJoinWaitlist && (
            <Button variant="outline" loading={busy} onClick={() => onJoinWaitlist(booking.id)}>
              Join waitlist
            </Button>
          )}
          {canCancel && (
            <Button variant="danger" loading={busy} onClick={() => onCancel(booking.id)}>
              Cancel booking
            </Button>
          )}
        </div>
      )}
    </Card>
  )
}

export default BookingCard
