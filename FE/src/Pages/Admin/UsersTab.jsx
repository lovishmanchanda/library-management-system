import { useEffect, useState } from "react"
import api, { getErrorMessage } from "../../api/axios"
import { roleLabels } from "../../constants/labels"
import InputField from "../../Components/InputField"
import PageState from "../../Components/PageState"
import UserProfile from "./UserProfile"

const UsersTab = () => {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [tries, setTries] = useState(0)

  const [search, setSearch] = useState("")
  const [selectedId, setSelectedId] = useState("")

  useEffect(() => {
    const getUsers = async () => {
      try {
        const response = await api.get("/admin/users")
        setUsers(response.data.data)
      } catch (error) {
        setError(getErrorMessage(error))
      } finally {
        setLoading(false)
      }
    }
    getUsers()
  }, [tries])

  const handleRetry = () => {
    setLoading(true)
    setError("")
    setTries(tries + 1)
  }

  // after a suspension the server sends the changed user. We keep the priority numbers we already have
  const handleUserChange = (changedUser) => {
    setUsers(users.map((user) => (user.id === changedUser.id ? { ...user, ...changedUser } : user)))
  }

  const term = search.trim().toLowerCase()
  const matches = users.filter((user) => user.name.toLowerCase().includes(term))
  const selectedUser = users.find((user) => user.id === selectedId)

  return (
    <div>
      <h2 className="text-xl font-bold">Members and their standing</h2>
      <p className="mt-1 text-sm text-muted">Search a member to see their score, their past requests and to suspend or restore access.</p>

      <PageState loading={loading} error={error} onRetry={handleRetry}>
        <div className="mt-4 max-w-md">
          <InputField label="Search by name" name="userSearch" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Type a name..." />
        </div>

        {term !== "" && (
          <div className="mt-3 max-w-md overflow-hidden rounded-2xl border border-line bg-white">
            {matches.length === 0 && <p className="px-4 py-3 text-sm text-muted">No users found.</p>}
            {matches.map((user) => (
              <button
                key={user.id}
                type="button"
                onClick={() => setSelectedId(user.id)}
                className="flex w-full items-center justify-between border-b border-line px-4 py-3 text-left text-sm last:border-b-0 hover:bg-cream"
              >
                <span className="font-medium">{user.name}</span>
                <span className="text-xs text-muted">{roleLabels[user.role] || user.role}</span>
              </button>
            ))}
          </div>
        )}

        {selectedUser && <UserProfile key={selectedUser.id} user={selectedUser} onUserChange={handleUserChange} />}
      </PageState>
    </div>
  )
}

export default UsersTab
