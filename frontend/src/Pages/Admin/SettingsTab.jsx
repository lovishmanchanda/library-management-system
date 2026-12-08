import { useContext, useEffect, useState } from "react"
import api, { getErrorMessage } from "../../api/axios"
import { ToastContext } from "../../Context/ToastContext"
import { examKindLabels } from "../../constants/labels"
import { formatDate } from "../../utils/dates"
import InputField from "../../Components/InputField"
import SelectField from "../../Components/SelectField"
import Button from "../../Components/Button"
import PageState from "../../Components/PageState"

const kindOptions = Object.keys(examKindLabels).map((key) => {
  return { value: key, label: examKindLabels[key] }
})

// the exam windows. A student can ask for an exam purpose only inside a window of the same kind
const SettingsTab = () => {
  const { showToast } = useContext(ToastContext)

  const [windows, setWindows] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [tries, setTries] = useState(0)

  const [startDate, setStartDate] = useState("")
  const [endDate, setEndDate] = useState("")
  const [kind, setKind] = useState("mid_semester_exam")
  const [errors, setErrors] = useState({})
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    const getWindows = async () => {
      try {
        const response = await api.get("/exam-windows")
        setWindows(response.data.data)
      } catch (error) {
        setError(getErrorMessage(error))
      } finally {
        setLoading(false)
      }
    }
    getWindows()
  }, [tries])

  const handleRetry = () => {
    setLoading(true)
    setError("")
    setTries(tries + 1)
  }

  const handleAdd = async (e) => {
    e.preventDefault()

    const newErrors = {}
    if (startDate === "") {
      newErrors.startDate = "Pick a start date"
    }
    if (endDate === "") {
      newErrors.endDate = "Pick an end date"
    } else if (startDate !== "" && startDate > endDate) {
      newErrors.endDate = "The end must not be before the start"
    }
    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) {
      return
    }

    setSaving(true)
    try {
      await api.post("/exam-windows", {
        title: "Exam Window " + startDate + " to " + endDate,
        startDate,
        endDate,
        kind,
      })
      showToast("Exam window added", "success")
      setStartDate("")
      setEndDate("")
      setTries(tries + 1)
    } catch (error) {
      showToast(getErrorMessage(error), "error")
    } finally {
      setSaving(false)
    }
  }

  const handleRemove = async (id) => {
    try {
      await api.delete("/exam-windows/" + id)
      showToast("Exam window removed", "success")
    } catch (error) {
      showToast(getErrorMessage(error), "error")
    }
    setTries(tries + 1)
  }

  return (
    <div>
      <h2 className="text-xl font-bold">When exam priority opens</h2>
      <p className="mt-1 max-w-2xl text-sm text-muted">
        A student can ask for an exam purpose (mid or end semester) only if the exam date is inside a window of the
        same kind. Windows of the kind "Other" do not unlock any exam purpose.
      </p>

      <form onSubmit={handleAdd} noValidate className="mt-6 grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <InputField label="Start date" name="examStart" type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} error={errors.startDate} />
        <InputField label="End date" name="examEnd" type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} error={errors.endDate} />
        <SelectField label="Kind" name="examKind" value={kind} onChange={(e) => setKind(e.target.value)} options={kindOptions} />
        <div className="sm:pt-5">
          <Button type="submit" loading={saving}>
            {saving ? "Adding..." : "Add window"}
          </Button>
        </div>
      </form>

      <div className="mt-8">
        <PageState loading={loading} error={error} empty={windows.length === 0} emptyMessage="No exam windows yet." onRetry={handleRetry}>
          <div className="overflow-x-auto rounded-2xl border border-line bg-white">
            <table className="w-full min-w-120 text-left text-sm">
              <thead className="bg-cream text-xs uppercase text-muted">
                <tr>
                  <th className="px-3 py-3">Start</th>
                  <th className="px-3 py-3">End</th>
                  <th className="px-3 py-3">Kind</th>
                  <th className="px-3 py-3">Actions</th>
                </tr>
              </thead>
              <tbody>
                {windows.map((window) => (
                  <tr key={window.id} className="border-t border-line">
                    <td className="px-3 py-3 font-medium">{formatDate(window.startDate)}</td>
                    <td className="px-3 py-3">{formatDate(window.endDate)}</td>
                    <td className="px-3 py-3">{examKindLabels[window.kind] || "Other"}</td>
                    <td className="px-3 py-3">
                      <Button variant="outline" onClick={() => handleRemove(window.id)} className="px-3! py-1! text-xs!">
                        Remove
                      </Button>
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

export default SettingsTab
