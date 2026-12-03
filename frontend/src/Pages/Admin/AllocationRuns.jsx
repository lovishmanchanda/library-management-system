import { formatDateTime } from "../../utils/dates"

// the history of all allocation runs
const AllocationRuns = ({ runs }) => {
  return (
    <div className="overflow-x-auto rounded-2xl border border-line bg-white">
      <table className="w-full min-w-150 text-left text-sm">
        <thead className="bg-cream text-xs uppercase text-muted">
          <tr>
            <th className="px-3 py-3">Date</th>
            <th className="px-3 py-3">Run by</th>
            <th className="px-3 py-3">Run at</th>
            <th className="px-3 py-3">Considered</th>
            <th className="px-3 py-3">Confirmed</th>
            <th className="px-3 py-3">Unallocated</th>
            <th className="px-3 py-3">Offers</th>
          </tr>
        </thead>
        <tbody>
          {runs.map((run) => (
            <tr key={run.id} className="border-t border-line">
              <td className="px-3 py-3 font-medium">{run.date}</td>
              <td className="px-3 py-3">{run.ranBy}</td>
              <td className="px-3 py-3">{formatDateTime(run.ranAt)}</td>
              <td className="px-3 py-3">{run.considered}</td>
              <td className="px-3 py-3">{run.confirmed}</td>
              <td className="px-3 py-3">{run.unallocated}</td>
              <td className="px-3 py-3">{run.offers}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default AllocationRuns
