import SeatGrid from "../../Components/SeatGrid"
import TableSeating from "../../Components/TableSeating"
import SeatLegend from "../../Components/SeatLegend"
import Button from "../../Components/Button"

// the seat map editor: click a square to add a seat or to take it away. seats is an object like { "0,0": true, "0,1": true }
const SeatMapEditor = ({ rows, cols, seats, onToggle, onFill, onClear, onRemove }) => {
  // the name of a seat, for example "A3": the row letter and the number of the seat in that row
  const getLabel = (row, col) => {
    let number = 0
    for (let c = 0; c <= col; c++) {
      if (seats[row + "," + c]) {
        number++
      }
    }
    return String.fromCharCode(65 + row) + number
  }

  // what a square looks like: a seat or an empty place
  const getCell = (row, col) => {
    if (seats[row + "," + col]) {
      return { state: "free", label: getLabel(row, col) }
    }
    return { state: "empty", label: "" }
  }

  return (
    <div className="mt-6 rounded-2xl border border-line bg-white p-4">
      <p className="text-sm text-muted">
        Click a square to add a seat or to remove it. Empty squares are aisles. The seats get names like A1, A2 ... and
        the number of seats becomes the capacity.
      </p>
      <SeatGrid rows={rows} cols={cols} getCell={getCell} onCellClick={onToggle} />
      <SeatLegend showEmpty={true} />
      <p className="mt-3 text-sm font-semibold">Seats: {Object.keys(seats).length} (this number is the capacity)</p>

      <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-brand">How students will see it</p>
      <div className="mt-2 rounded-2xl bg-cream/70 p-4">
        <TableSeating rows={rows} cols={cols} getCell={getCell} onCellClick={() => {}} />
      </div>
      <div className="mt-3 flex flex-wrap gap-2">
        <Button variant="outline" onClick={onFill} className="px-4! py-1.5!">
          Fill all squares
        </Button>
        <Button variant="outline" onClick={onClear} className="px-4! py-1.5!">
          Clear all squares
        </Button>
        <Button variant="danger" onClick={onRemove} className="px-4! py-1.5!">
          Remove seat map
        </Button>
      </div>
    </div>
  )
}

export default SeatMapEditor
