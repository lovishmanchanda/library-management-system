// Upcoming, Active or Completed, from the date and the times of the booking
export const getTimeStatus = (booking) => {
  const now = new Date()
  const start = new Date(booking.date + "T" + booking.startTime)
  const end = new Date(booking.date + "T" + booking.endTime)

  if (now < start) {
    return "Upcoming"
  }
  if (now <= end) {
    return "Active"
  }
  return "Completed"
}

// one plain sentence that tells the student what the status means
export const getStatusHelp = (booking, timeStatus) => {
  if (booking.status === "pending") {
    return "Your request is waiting. Seats are given when the admin runs the allocation for this date."
  }
  if (booking.status === "confirmed") {
    if (timeStatus === "Upcoming") {
      return "Your seats are booked."
    }
    if (timeStatus === "Active") {
      return "Your booking is on now."
    }
    return ""
  }
  if (booking.status === "unallocated") {
    if (booking.offer && booking.offer.status === "offered") {
      return "There was no room for your whole group. Accept or reject the alternative below, or choose to wait."
    }
    return "There was no room for your whole group. You can join the waitlist, book another time or resource, or cancel."
  }
  if (booking.status === "waitlisted") {
    return "You are waiting in the queue. You are confirmed automatically if a seat frees up."
  }
  if (booking.status === "cancelled") {
    return "This booking was cancelled."
  }
  if (booking.status === "no_show") {
    return "You did not come to this booking."
  }
  return ""
}

// "Just me" or "Group of 3 (with Asha, Ravi)"
export const getGroupText = (booking) => {
  if (!booking.groupSize || booking.groupSize <= 1) {
    return "Just me"
  }
  let text = "Group of " + booking.groupSize
  if (booking.members && booking.members.length > 0) {
    const names = booking.members.map((member) => member.name).join(", ")
    text = text + " (with " + names + ")"
  }
  return text
}
