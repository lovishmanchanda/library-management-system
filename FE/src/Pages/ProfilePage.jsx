import { useContext, useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import api, { getErrorMessage } from "../api/axios"
import { AuthContext } from "../Context/AuthContext"
import { ToastContext } from "../Context/ToastContext"
import { roleLabels } from "../constants/labels"
import Card from "../Components/Card"
import Badge from "../Components/Badge"
import Button from "../Components/Button"
import PageState from "../Components/PageState"
import InfoRow from "../Components/InfoRow"
import Icon from "../Components/Icon"

const ProfilePage = () => {
  const { logout, updateUser } = useContext(AuthContext)
  const { showToast } = useContext(ToastContext)
  const navigate = useNavigate()

  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [tries, setTries] = useState(0)

  // fresh data of the logged in user from the server. It loads again when "tries" changes
  useEffect(() => {
    const getProfile = async () => {
      try {
        const response = await api.get("/auth/me")
        setProfile(response.data.data)
        // the header shows the strikes, so the saved user is updated too
        updateUser(response.data.data)
      } catch (error) {
        setError(getErrorMessage(error))
      } finally {
        setLoading(false)
      }
    }
    getProfile()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tries])

  const handleRetry = () => {
    setLoading(true)
    setError("")
    setTries(tries + 1)
  }

  const handleLogout = () => {
    logout()
    showToast("Logged out", "success")
    navigate("/")
  }

  let content = null
  if (profile) {
    // the priority numbers come from the server
    const priority = profile.priority || { roleScore: 0, reliabilityScore: 0, recentNoShows: 0 }
    const priorityScore = priority.roleScore + priority.reliabilityScore
    const initial = profile.name ? profile.name.trim().charAt(0).toUpperCase() : "U"

    content = (
      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="flex flex-col items-center text-center">
          <span className="flex h-20 w-20 items-center justify-center rounded-full bg-brand text-3xl font-bold text-white">
            {initial}
          </span>
          <h2 className="mt-4 text-xl font-bold">{profile.name}</h2>
          <div className="mt-2">
            <Badge tone="brand">{roleLabels[profile.role] || profile.role}</Badge>
          </div>
          <p className="mt-4 text-sm text-muted">Account standing</p>
          <p className={"font-semibold " + (profile.suspended ? "text-danger" : "text-brand")}>
            {profile.suspended ? "Suspended" : "Good standing"}
          </p>
          <Button variant="outline" onClick={handleLogout} className="mt-6 w-full">
            Log out
          </Button>
        </Card>

        <div className="space-y-6 lg:col-span-2">
          <Card>
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-brand">
              <Icon name="book" size={16} />
              Your studies
            </p>
            <div className="mt-2">
              {profile.studentId && <InfoRow label="Student ID" value={profile.studentId} />}
              {profile.course && <InfoRow label="Course" value={profile.course} />}
              {profile.semester && <InfoRow label="Current semester" value={"Semester " + profile.semester} />}
              {profile.department && <InfoRow label="Department" value={profile.department} />}
            </div>
          </Card>

          <Card>
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-brand">
              <Icon name="star" size={16} />
              Standing and score
            </p>
            <div className="mt-2">
              <InfoRow label="Email address" value={profile.email} />
              <InfoRow label="No-show strikes" value={(profile.noShowCount || 0) + " strikes"} />
              <InfoRow
                label="Reliability score"
                value={
                  priority.reliabilityScore +
                  " / 10 (" +
                  priority.recentNoShows +
                  " no-show" +
                  (priority.recentNoShows === 1 ? "" : "s") +
                  " in the last 90 days)"
                }
              />
              <InfoRow
                label={"Priority score (role " + priority.roleScore + " + reliability " + priority.reliabilityScore + ")"}
                value={priorityScore + " pts"}
              />
            </div>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <p className="text-xs font-semibold uppercase tracking-widest text-brand">Member</p>
      <h1 className="mt-1 text-3xl font-bold">Your library card</h1>
      <p className="mt-2 max-w-xl text-sm text-muted">Who you are in the library, and how your requests are ranked.</p>

      <div className="mt-8">
        <PageState loading={loading} error={error} onRetry={handleRetry}>
          {content}
        </PageState>
      </div>
    </div>
  )
}

export default ProfilePage
