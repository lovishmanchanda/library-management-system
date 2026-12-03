const cellStyles = {
  empty: "border border-dashed border-line",
  free: "border border-line bg-white hover:border-brand",
  taken: "border border-ink bg-ink text-white/60 cursor-not-allowed",
  chosen: "border border-ink bg-peach",
}

// draws rows x cols squares. getCell(row, col) gives back {state, label}
// state is "empty" (no seat there), "free", "taken" or "chosen". onCellClick(row, col) is called on a click
// picker = true hides the empty squares (the student does not need to see them)
const SeatGrid = ({ rows, cols, getCell, onCellClick, picker = false }) => {
  const cells = []

  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const cell = getCell(row, col)
      let style = cellStyles[cell.state]
      if (picker && cell.state === "empty") {
        style = "invisible"
      }

      cells.push(
        <button
          key={row + "-" + col}
          type="button"
          disabled={cell.state === "taken"}
          title={cell.label}
          onClick={() => onCellClick(row, col)}
          className={"h-9 w-9 rounded-lg text-[10px] font-semibold " + style}
        >
          {cell.label}
        </button>
      )
    }
  }

  return (
    <div className="grid gap-1.5 overflow-x-auto p-2" style={{ gridTemplateColumns: "repeat(" + cols + ", 2.25rem)" }}>
      {cells}
    </div>
  )
}

export default SeatGrid
