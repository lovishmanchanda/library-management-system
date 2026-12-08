import { formatDateTime } from "../../utils/dates"
import Button from "../../Components/Button"

// an alternative room the server offers when the request did not fit. The offer does not hold the seats
const OfferBox = ({ booking, busy, onAnswer }) => {
  const offered = booking.offer.resource

  return (
    <div className="mt-4 rounded-xl border border-brand bg-blush/50 p-4">
      <p className="text-sm font-semibold">
        Alternative offered: {offered.label}
        {offered.zone ? " (" + offered.zone + ")" : ""} at the same time.
      </p>
      <p className="mt-1 text-sm text-muted">
        The offer is open until {formatDateTime(booking.offer.expiresAt)}. It does not hold the seats.
      </p>
      <div className="mt-3 flex gap-2">
        <Button loading={busy} onClick={() => onAnswer(booking.id, "accept")} className="px-4! py-1.5!">
          Accept
        </Button>
        <Button variant="outline" loading={busy} onClick={() => onAnswer(booking.id, "reject")} className="px-4! py-1.5!">
          Reject
        </Button>
      </div>
    </div>
  )
}

export default OfferBox
