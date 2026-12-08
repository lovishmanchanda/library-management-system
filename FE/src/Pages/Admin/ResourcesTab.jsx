import { useContext, useEffect, useRef, useState } from "react"
import api, { getErrorMessage } from "../../api/axios"
import { ToastContext } from "../../Context/ToastContext"
import Button from "../../Components/Button"
import PageState from "../../Components/PageState"
import ResourceForm from "./ResourceForm"

const ResourcesTab = () => {
  const { showToast } = useContext(ToastContext)
  const formRef = useRef(null)

  const [resources, setResources] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [tries, setTries] = useState(0)

  // the room that is edited (null = a new room). The key makes the form start again with the new values
  const [editing, setEditing] = useState(null)
  const [formKey, setFormKey] = useState(0)

  useEffect(() => {
    const getResources = async () => {
      try {
        const response = await api.get("/resources")
        setResources(response.data.data)
      } catch (error) {
        setError(getErrorMessage(error))
      } finally {
        setLoading(false)
      }
    }
    getResources()
  }, [tries])

  const handleRetry = () => {
    setLoading(true)
    setError("")
    setTries(tries + 1)
  }

  // for a room with a seat map we ask the server for the map
  const handleEdit = async (resource) => {
    let room = resource
    if (resource.hasSeatMap) {
      try {
        const response = await api.get("/resources/" + resource.id)
        room = response.data.data
      } catch (error) {
        showToast(getErrorMessage(error), "error")
        return
      }
    }
    setEditing(room)
    setFormKey(formKey + 1)
    formRef.current.scrollIntoView({ behavior: "smooth" })
  }

  const handleDelete = async (resource) => {
    if (!window.confirm('Delete "' + resource.label + '"? Existing reservations will not be removed.')) {
      return
    }
    try {
      await api.delete("/resources/" + resource.id)
      showToast("Resource deleted", "success")
    } catch (error) {
      // for example: the resource still has upcoming confirmed bookings
      showToast(getErrorMessage(error), "error")
    }
    setTries(tries + 1)
  }

  // after a save, or when the edit is cancelled
  const resetForm = () => {
    setEditing(null)
    setFormKey(formKey + 1)
  }

  const handleSaved = () => {
    resetForm()
    setTries(tries + 1)
  }

  return (
    <div>
      <h2 className="text-xl font-bold">Rooms and their seat maps</h2>
      <p className="mt-1 text-sm text-muted">Add a room, draw where the tables and chairs are, or take a room out of use.</p>

      <div ref={formRef} className="mt-4">
        <ResourceForm key={formKey} editing={editing} onSaved={handleSaved} onCancel={resetForm} />
      </div>

      <h3 className="mt-10 text-lg font-bold">Current rooms</h3>
      <div className="mt-4">
        <PageState loading={loading} error={error} empty={resources.length === 0} emptyMessage="No resources yet." onRetry={handleRetry}>
          <div className="overflow-x-auto rounded-2xl border border-line bg-white">
            <table className="w-full min-w-180 text-left text-sm">
              <thead className="bg-cream text-xs uppercase text-muted">
                <tr>
                  <th className="px-3 py-3">Label</th>
                  <th className="px-3 py-3">Type</th>
                  <th className="px-3 py-3">Zone</th>
                  <th className="px-3 py-3">Capacity</th>
                  <th className="px-3 py-3">Seat map</th>
                  <th className="px-3 py-3">Status</th>
                  <th className="px-3 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {resources.map((resource) => (
                  <tr key={resource.id} className="border-t border-line">
                    <td className="px-3 py-3 font-medium">{resource.label}</td>
                    <td className="px-3 py-3">{resource.type.replace("_", " ")}</td>
                    <td className="px-3 py-3">{resource.zone}</td>
                    <td className="px-3 py-3">{resource.capacity}</td>
                    <td className="px-3 py-3">{resource.hasSeatMap ? resource.seatCount + " seats" : "No map"}</td>
                    <td className="px-3 py-3">{resource.active === false ? "Inactive" : "Active"}</td>
                    <td className="px-3 py-3">
                      <div className="flex gap-1.5">
                        <Button variant="outline" onClick={() => handleEdit(resource)} className="px-3! py-1! text-xs!">
                          Edit
                        </Button>
                        <Button variant="danger" onClick={() => handleDelete(resource)} className="px-3! py-1! text-xs!">
                          Delete
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </PageState>
      </div>
    </div>
  )
}

export default ResourcesTab
