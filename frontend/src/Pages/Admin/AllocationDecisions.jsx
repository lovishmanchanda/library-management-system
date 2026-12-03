import { purposeLabels } from "../../constants/labels"

// the table with the decision for every request of the run
const AllocationDecisions = ({ decisions }) => {
  return (
    <div className="overflow-x-auto rounded-2xl border border-line bg-white">
      <table className="w-full min-w-200 text-left text-sm">
        <thead className="bg-cream text-xs uppercase text-muted">
          <tr>
            <th className="px-3 py-3">Student</th>
            <th className="px-3 py-3">Resource</th>
            <th className="px-3 py-3">Time</th>
            <th className="px-3 py-3">Purpose</th>
            <th className="px-3 py-3">Group</th>
            <th className="px-3 py-3">Seats</th>
            <th className="px-3 py-3">Tier</th>
            <th className="px-3 py-3">Score</th>
            <th className="px-3 py-3">Result</th>
            <th className="px-3 py-3">Offer</th>
            <th className="px-3 py-3">Reason</th>
          </tr>
        </thead>
        <tbody>
          {decisions.map((decision) => (
            <tr key={decision.id} className="border-t border-line">
              <td className="px-3 py-3 font-medium">{decision.user}</td>
              <td className="px-3 py-3">{decision.resource}</td>
              <td className="px-3 py-3">
                {decision.startTime} - {decision.endTime}
              </td>
              <td className="px-3 py-3">{purposeLabels[decision.purpose] || decision.purpose}</td>
              <td className="px-3 py-3">{decision.groupSize}</td>
              <td className="px-3 py-3">{decision.seats.length > 0 ? decision.seats.join(", ") : "-"}</td>
              <td className="px-3 py-3">{decision.tier}</td>
              <td className="px-3 py-3">{decision.score}</td>
              <td className="px-3 py-3">{decision.status}</td>
              <td className="px-3 py-3">
                {decision.offer
                  ? decision.offer.resource
                    ? decision.offer.status + " (" + decision.offer.resource + ")"
                    : decision.offer.status
                  : "-"}
              </td>
              <td className="px-3 py-3 text-muted">{decision.reason || ""}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default AllocationDecisions
