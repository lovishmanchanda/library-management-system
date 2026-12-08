// the table of the bookings that are happening right now
const LiveBookings = ({ bookings }) => {
  return (
    <div className="overflow-x-auto rounded-2xl border border-line bg-white">
      <table className="w-full min-w-120 text-left text-sm">
        <thead className="bg-cream text-xs uppercase text-muted">
          <tr>
            <th className="px-3 py-3">User</th>
            <th className="px-3 py-3">Resource</th>
            <th className="px-3 py-3">Started</th>
            <th className="px-3 py-3">Ends</th>
            <th className="px-3 py-3">Checked in</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((booking) => (
            <tr key={booking.id} className="border-t border-line">
              <td className="px-3 py-3 font-medium">{booking.user ? booking.user.name : "Unknown"}</td>
              <td className="px-3 py-3">{booking.resource ? booking.resource.label : "Unknown"}</td>
              <td className="px-3 py-3">{booking.startTime}</td>
              <td className="px-3 py-3">{booking.endTime}</td>
              <td className="px-3 py-3">{booking.checkedIn ? "Yes" : "No"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default LiveBookings
