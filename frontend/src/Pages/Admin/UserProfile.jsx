import { useContext, useState } from "react"
import api, { getErrorMessage } from "../../api/axios"
import { ToastContext } from "../../Context/ToastContext"
import { roleLabels } from "../../constants/labels"
import Card from "../../Components/Card"
import Badge from "../../Components/Badge"
import Button from "../../Components/Button"
import InputField from "../../Components/InputField"
import SelectField from "../../Components/SelectField"
import InfoRow from "../../Components/InfoRow"
import UserHistory from "./UserHistory"

const durations = [
  { value: "1", label: "1 day" },
  { value: "7", label: "7 days" },
  { value: "30", label: "30 days" },
  { value: "indefinite", label: "Indefinite" },
]

// details of the chosen user, the numbers of the priority score, the suspension and the booking history
const UserProfile = ({ user, onUserChange }) => {
  const { showToast } = useContext(ToastContext)

  const [duration, setDuration] = useState("1")
  const [reason, setReason] = useState("")
  const [saving, setSaving] = useState(false)

  // the numbers come from the server, nothing is calculated here
  const priority = user.priority || { roleScore: 0, reliabilityScore: 0, recentNoShows: 0 }
  const roleMax = user.role === "faculty" ? 15 : 10

  const handleSuspend = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      // days is 1, 7, 30 or null (no end date). The server calculates the end date
      const days = duration === "indefinite" ? null : Number(duration)
      const response = await api.post("/admin/users/" + user.id + "/suspend", { days, reason })
      onUserChange(response.data.data)
      setReason("")
      showToast("User suspended", "success")
    } catch (error) {
      showToast(getErrorMessage(error), "error")
    } finally {
      setSaving(false)
    }
  }

  const handleUnsuspend = async () => {
    setSaving(true)
    try {
      const response = await api.post("/admin/users/" + user.id + "/unsuspend", {})
      onUserChange(response.data.data)
      showToast("Suspension lifted", "success")
    } catch (error) {
      showToast(getErrorMessage(error), "error")
    } finally {
      setSaving(false)
    }
  }

  let suspendText = "Not suspended."
  if (user.suspended) {
    const untilText = user.suspendedUntil ? "until " + user.suspendedUntil.slice(0, 10) : "indefinitely"
    const reasonText = user.suspendReason ? " - " + user.suspendReason : ""
    suspendText = "Suspended " + untilText + reasonText
  }

  return (
    <div className="mt-8">
      <div className="flex flex-wrap items-center gap-3">
        <h3 className="text-xl font-bold">{user.name}</h3>
        <Badge tone="brand">{roleLabels[user.role] || user.role}</Badge>
        {user.suspended && <Badge tone="danger">Suspended</Badge>}
      </div>
      <p className="text-sm text-muted">{user.email}</p>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <Card>
          <p className="text-xs font-semibold uppercase tracking-widest text-brand">Overview</p>
          <InfoRow label="Role" value={roleLabels[user.role] || user.role} />
          <InfoRow label="No-shows" value={user.noShowCount || 0} />
          <InfoRow label="Reliability score" value={priority.reliabilityScore + " / 10"} />
        </Card>

        <Card>
          <p className="text-xs font-semibold uppercase tracking-widest text-brand">Priority breakdown</p>
          <p className="mt-1 text-xs text-muted">
            Inside the same purpose, the request with the higher score is allocated first.
          </p>
          <InfoRow label="Role" value={priority.roleScore + " / " + roleMax} />
          <InfoRow label={"Reliability (" + priority.recentNoShows + " no-shows in 90 days)"} value={priority.reliabilityScore + " / 10"} />
          <InfoRow label="Score" value={priority.roleScore + priority.reliabilityScore} />
        </Card>

        <Card>
          <p className="text-xs font-semibold uppercase tracking-widest text-brand">Access control</p>
          <p className="mt-2 text-sm">{suspendText}</p>
          {user.suspended ? (
            <Button variant="outline" loading={saving} onClick={handleUnsuspend} className="mt-4">
              Lift suspension
            </Button>
          ) : (
            <form onSubmit={handleSuspend} className="mt-4 space-y-3">
              <SelectField label="Duration" name="suspendDuration" value={duration} onChange={(e) => setDuration(e.target.value)} options={durations} />
              <InputField label="Reason" name="suspendReason" value={reason} onChange={(e) => setReason(e.target.value)} placeholder="e.g. repeated no-shows" />
              <Button type="submit" variant="danger" loading={saving}>
                Suspend user
              </Button>
            </form>
          )}
        </Card>
      </div>

      <h3 className="mt-8 text-lg font-bold">Booking history</h3>
      <div className="mt-4">
        <UserHistory userId={user.id} />
      </div>
    </div>
  )
}

export default UserProfile
