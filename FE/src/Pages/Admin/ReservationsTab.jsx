import { useContext, useEffect, useState } from "react"
import api, { getErrorMessage } from "../../api/axios"
import { ToastContext } from "../../Context/ToastContext"
import PageState from "../../Components/PageState"
import ReservationFilters from "./ReservationFilters"
import ReservationRow from "./ReservationRow"

const ReservationsTab = () => {
  const { showToast } = useContext(ToastContext)

  const [reservations, setReservations] = useState([])
  const [users, setUsers] = useState([])
  const [resources, setResources] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [tries, setTries] = useState(0)
  const [busyId, setBusyId] = useState("")

  const [status, setStatus] = useState("")
  const [date, setDate] = useState("")
  const [userId, setUserId] = useState("")
  const [resourceId, setResourceId] = useState("")

  // the users and the resources fill the two drop downs, they are loaded once
  useEffect(() => {
    const getFilterLists = async () => {
      try {
        const [usersResponse, resourcesResponse] = await Promise.all([api.get("/admin/users"), api.get("/resources")])
        setUsers(usersResponse.data.data)
        setResources(resourcesResponse.data.data)
      } catch (error) {
        setError(getErrorMessage(error))
      }
    }
    getFilterLists()
  }, [])

  // the server filters by status and date. The user and resource filters are done below
  useEffect(() => {
    const getReservations = async () => {
      try {
        const params = {}
        if (status !== "") {
          params.status = status
        }
        if (date !== "") {
          params.date = date
        }
        const response = await api.get("/admin/reservations", { params })
        setReservations(response.data.data)
        setError("")
      } catch (error) {
        setError(getErrorMessage(error))
      } finally {
        setLoading(false)
      }
    }
    getReservations()
  }, [status, date, tries])

  const handleRetry = () => {
    setLoading(true)
    setError("")
    setTries(tries + 1)
  }

  const handleFilterChange = (e) => {
    const value = e.target.value
    if (e.target.name === "status") {
      setStatus(value)
    } else if (e.target.name === "date") {
      setDate(value)
    } else if (e.target.name === "userId") {
      setUserId(value)
    } else {
      setResourceId(value)
    }
  }

  const handleClear = () => {
    setStatus("")
    setDate("")
    setUserId("")
    setResourceId("")
  }

  // the four buttons do the same: send the request, show a short message and load the table again
  const sendAction = async (id, request, successText) => {
    setBusyId(id)
    try {
      const response = await request()
      // a cancel or a delete can give the free seats to waitlisted requests
      const confirmed = response.data.data ? response.data.data.waitlistConfirmed : 0
      if (confirmed > 0) {
        showToast(confirmed + " waitlisted request(s) confirmed", "info")
      } else {
        showToast(successText, "success")
      }
    } catch (error) {
      showToast(getErrorMessage(error), "error")
    } finally {
      setBusyId("")
      setTries(tries + 1)
    }
  }

  // the server still refuses it if the whole group does not fit
  const handleConfirm = (id) => sendAction(id, () => api.post("/admin/reservations/" + id + "/confirm", {}), "Reservation confirmed")

  const handleCancel = (id) => sendAction(id, () => api.post("/admin/reservations/" + id + "/cancel", {}), "Reservation cancelled")

  // the server marks the booking and adds one strike to the user. Nobody is promoted
  const handleNoShow = (id) => sendAction(id, () => api.post("/admin/reservations/" + id + "/no-show", {}), "Marked as no-show")

  const handleDelete = (booking) => {
    const name = booking.user ? booking.user.name : "this user"
    if (window.confirm("Delete the reservation for " + name + " on " + booking.date + "?")) {
      sendAction(booking.id, () => api.delete("/admin/reservations/" + booking.id), "Reservation deleted")
    }
  }

  let visible = reservations
  if (userId !== "") {
    visible = visible.filter((booking) => booking.user && booking.user.id === userId)
  }
  if (resourceId !== "") {
    visible = visible.filter((booking) => booking.resource && booking.resource.id === resourceId)
  }
  visible = [...visible].sort((a, b) => (a.date + " " + a.startTime).localeCompare(b.date + " " + b.startTime))

  return (
    <div>
      <h2 className="text-xl font-bold">Every request in one table</h2>
      <p className="mt-1 text-sm text-muted">Filter, confirm, cancel or mark no-shows.</p>
      <div className="mt-4">
        <ReservationFilters
          status={status}
          date={date}
          userId={userId}
          resourceId={resourceId}
          users={users}
          resources={resources}
          onChange={handleFilterChange}
          onClear={handleClear}
        />
      </div>

      <div className="mt-6">
        <PageState loading={loading} error={error} empty={visible.length === 0} emptyMessage="No reservations match this filter." onRetry={handleRetry}>
          <div className="overflow-x-auto rounded-2xl border border-line bg-white">
            <table className="w-full min-w-300 text-left text-sm">
              <thead className="bg-cream text-xs uppercase text-muted">
                <tr>
                  <th className="px-3 py-3">User</th>
                  <th className="px-3 py-3">Resource</th>
                  <th className="px-3 py-3">Date</th>
                  <th className="px-3 py-3">Time</th>
                  <th className="px-3 py-3">Purpose</th>
                  <th className="px-3 py-3">Group</th>
                  <th className="px-3 py-3">Seats</th>
                  <th className="px-3 py-3">Priority</th>
                  <th className="px-3 py-3">Status</th>
                  <th className="px-3 py-3">Reason</th>
                  <th className="px-3 py-3">Offer</th>
                  <th className="px-3 py-3">Queue</th>
                  <th className="px-3 py-3">Checked in</th>
                  <th className="px-3 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {visible.map((booking) => (
                  <ReservationRow
                    key={booking.id}
                    booking={booking}
                    busy={busyId === booking.id}
                    onConfirm={handleConfirm}
                    onCancel={handleCancel}
                    onNoShow={handleNoShow}
                    onDelete={handleDelete}
                  />
                ))}
              </tbody>
            </table>
          </div>
        </PageState>
      </div>
    </div>
  )
}

export default ReservationsTab
