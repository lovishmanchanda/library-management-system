// the small key under a seat map. showEmpty is for the admin editor
const SeatLegend = ({ showEmpty = false }) => {
  return (
    <div className="flex flex-wrap gap-4 text-xs text-muted">
      {showEmpty && (
        <span className="flex items-center gap-1.5">
          <span className="h-4 w-4 rounded border border-dashed border-line"></span> No seat
        </span>
      )}
      <span className="flex items-center gap-1.5">
        <span className="h-4 w-4 rounded-t-lg rounded-b-sm border border-line bg-cream"></span> Available
      </span>
      <span className="flex items-center gap-1.5">
        <span className="h-4 w-4 rounded-t-lg rounded-b-sm border border-ink bg-ink"></span> Taken
      </span>
      <span className="flex items-center gap-1.5">
        <span className="h-4 w-4 rounded-t-lg rounded-b-sm border border-ink bg-peach"></span> Selected
      </span>
    </div>
  )
}

export default SeatLegend
