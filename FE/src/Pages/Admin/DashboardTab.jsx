import { useContext, useEffect, useState } from "react"
import api, { getErrorMessage } from "../../api/axios"
import { ToastContext } from "../../Context/ToastContext"
import { getToday } from "../../utils/dates"
import Button from "../../Components/Button"
import Icon from "../../Components/Icon"
import SelectField from "../../Components/SelectField"
import PageState from "../../Components/PageState"
import StatCard from "./StatCard"
import LiveBookings from "./LiveBookings"
import MessageCard from "./MessageCard"

const filterOptions = [
  { value: "all", label: "All messages" },
  { value: "unread", label: "Unread only" },
  { value: "hold", label: "Hold requests only" },
]

// a confirmed booking of today whose time slot is on right now
const isHappeningNow = (booking) => {
  if (booking.status !== "confirmed" || booking.date !== getToday()) {
    return false
  }
  const now = new Date()
  const start = new Date(booking.date + "T" + booking.startTime)
  const end = new Date(booking.date + "T" + booking.endTime)
  return now >= start && now <= end
}

const DashboardTab = () => {
  const { showToast } = useContext(ToastContext)

  const [reservations, setReservations] = useState([])
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [tries, setTries] = useState(0)

  const [messageFilter, setMessageFilter] = useState("unread")
  const [busyId, setBusyId] = useState("")

  useEffect(() => {
    const getDashboardData = async () => {
      try {
        const [reservationsResponse, messagesResponse] = await Promise.all([api.get("/admin/reservations"), api.get("/messages")])
        setReservations(reservationsResponse.data.data)
        setMessages(messagesResponse.data.data)
      } catch (error) {
        setError(getErrorMessage(error))
      } finally {
        setLoading(false)
      }
    }
    getDashboardData()
  }, [tries])

  const reload = () => setTries(tries + 1)

  const handleRetry = () => {
    setLoading(true)
    setError("")
    reload()
  }

  const handleResolve = async (id) => {
    setBusyId(id)
    try {
      await api.patch("/messages/" + id, { status: "read" })
      showToast("Message marked as resolved", "success")
    } catch (error) {
      showToast(getErrorMessage(error), "error")
    } finally {
      setBusyId("")
      reload()
    }
  }

  const handleDelete = async (id) => {
    setBusyId(id)
    try {
      await api.delete("/messages/" + id)
      showToast("Message deleted", "success")
    } catch (error) {
      showToast(getErrorMessage(error), "error")
    } finally {
      setBusyId("")
      reload()
    }
  }

  const handleMarkAllRead = async () => {
    const unreadMessages = messages.filter((message) => message.status === "unread")
    try {
      for (let i = 0; i < unreadMessages.length; i++) {
        await api.patch("/messages/" + unreadMessages[i].id, { status: "read" })
      }
      showToast("All messages marked as read", "success")
    } catch (error) {
      showToast(getErrorMessage(error), "error")
    }
    reload()
  }

  // the numbers of "Today at a glance"
  const today = getToday()
  const liveBookings = reservations.filter(isHappeningNow)
  const unreadCount = messages.filter((message) => message.status === "unread").length

  let visibleMessages = messages
  if (messageFilter === "unread") {
    visibleMessages = messages.filter((message) => message.status === "unread")
  } else if (messageFilter === "hold") {
    visibleMessages = messages.filter((message) => (message.subject || "").toLowerCase().includes("hold"))
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold">Today in the library</h2>
          <p className="text-sm text-muted">What was booked, what is on right now, and what the students wrote to the desk.</p>
        </div>
        <Button variant="outline" onClick={handleRetry}>
          Refresh
        </Button>
      </div>

      <div className="mt-6">
        <PageState loading={loading} error={error} onRetry={handleRetry}>
          <h3 className="flex items-center gap-2 text-lg font-bold">
            <Icon name="chart" size={20} className="text-brand" />
            Numbers for today
          </h3>
          <div className="mt-4 grid grid-cols-2 gap-4 lg:grid-cols-3">
            <StatCard icon="calendar" value={reservations.filter((booking) => booking.date === today).length} label="Reservations today" />
            <StatCard icon="clock" value={liveBookings.length} label="Happening right now" />
            <StatCard icon="list" value={reservations.filter((booking) => booking.status === "pending").length} label="Waiting for allocation" />
            <StatCard icon="alert" value={reservations.filter((booking) => booking.status === "unallocated").length} label="Unallocated" />
            <StatCard icon="user" value={reservations.filter((booking) => booking.date === today && booking.status === "no_show").length} label="No-shows today" />
            <StatCard icon="mail" value={unreadCount} label="Unread messages" highlight={true} />
          </div>

          <div className="mt-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h3 className="flex items-center gap-2 text-lg font-bold">
                <Icon name="message" size={20} className="text-brand" />
                Messages from students
              </h3>
              <p className="text-sm text-muted">Questions and hold requests sent to the library desk.</p>
            </div>
            <div className="flex flex-wrap items-end gap-3">
              <div className="w-48">
                <SelectField label="Show" name="messageFilter" value={messageFilter} onChange={(e) => setMessageFilter(e.target.value)} options={filterOptions} />
              </div>
              <Button variant="outline" onClick={handleMarkAllRead}>
                Mark all read
              </Button>
            </div>
          </div>

          <div className="mt-4 space-y-4">
            {visibleMessages.length === 0 && <p className="text-sm text-muted">No messages found.</p>}
            {visibleMessages.map((message) => (
              <MessageCard key={message.id} message={message} busy={busyId === message.id} onResolve={handleResolve} onDelete={handleDelete} />
            ))}
          </div>

          <h3 className="mt-10 flex items-center gap-2 text-lg font-bold">
            <Icon name="clock" size={20} className="text-brand" />
            In the room right now
          </h3>
          <p className="text-sm text-muted">Bookings whose time slot is on at this moment.</p>
          <div className="mt-4">
            {liveBookings.length === 0 ? <p className="text-sm text-muted">Nothing is happening right now.</p> : <LiveBookings bookings={liveBookings} />}
          </div>
        </PageState>
      </div>
    </div>
  )
}

export default DashboardTab
