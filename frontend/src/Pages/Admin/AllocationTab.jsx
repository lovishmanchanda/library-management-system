import { useContext, useEffect, useState } from "react"
import api, { getErrorMessage } from "../../api/axios"
import { ToastContext } from "../../Context/ToastContext"
import InputField from "../../Components/InputField"
import Button from "../../Components/Button"
import PageState from "../../Components/PageState"
import AllocationDecisions from "./AllocationDecisions"
import AllocationRuns from "./AllocationRuns"

const AllocationTab = () => {
  const { showToast } = useContext(ToastContext)

  const [date, setDate] = useState("")
  const [running, setRunning] = useState(false)
  const [summary, setSummary] = useState(null)
  const [decisions, setDecisions] = useState([])

  const [runs, setRuns] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [tries, setTries] = useState(0)

  // the history of the runs. It loads again when "tries" changes (after a run or the retry button)
  useEffect(() => {
    const getRuns = async () => {
      try {
        const response = await api.get("/admin/allocation-runs")
        setRuns(response.data.data)
      } catch (error) {
        setError(getErrorMessage(error))
      } finally {
        setLoading(false)
      }
    }
    getRuns()
  }, [tries])

  const handleRetry = () => {
    setLoading(true)
    setError("")
    setTries(tries + 1)
  }

  const handleRun = async (e) => {
    e.preventDefault()
    if (date === "") {
      showToast("Pick a booking date first", "error")
      return
    }

    setRunning(true)
    try {
      const response = await api.post("/admin/allocate", { date })
      setSummary(response.data.data.run)
      setDecisions(response.data.data.decisions)
      showToast("Allocation finished", "success")
      setTries(tries + 1)
    } catch (error) {
      showToast(getErrorMessage(error), "error")
    } finally {
      setRunning(false)
    }
  }

  return (
    <div>
      <h2 className="text-xl font-bold">Hand out the seats</h2>
      <p className="mt-1 max-w-2xl text-sm text-muted">
        Pick a booking date and run the allocation. The pending and unallocated requests of that date are ranked and
        confirmed in order while seats are left.
      </p>

      <form onSubmit={handleRun} className="mt-6 flex flex-wrap items-end gap-4">
        <div className="w-full sm:w-56">
          <InputField label="Booking date" name="allocationDate" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
        </div>
        <Button type="submit" loading={running}>
          {running ? "Running..." : "Run allocation"}
        </Button>
      </form>

      {summary && (
        <p className="mt-6 rounded-xl bg-blush px-4 py-3 text-sm">
          Allocation for {summary.date}: {summary.considered} request(s) considered, {summary.confirmed} newly confirmed,{" "}
          {summary.unallocated} unallocated, {summary.offers} alternative offer(s) made.
        </p>
      )}

      {decisions.length > 0 && (
        <div className="mt-6">
          <AllocationDecisions decisions={decisions} />
        </div>
      )}

      <h3 className="mt-10 text-lg font-bold">Earlier runs</h3>
      <div className="mt-4">
        <PageState loading={loading} error={error} empty={runs.length === 0} emptyMessage="No allocation has been run yet." onRetry={handleRetry}>
          <AllocationRuns runs={runs} />
        </PageState>
      </div>
    </div>
  )
}

export default AllocationTab
