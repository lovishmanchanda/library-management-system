import { findSeat } from "../../utils/seats"
import Button from "../../Components/Button"
import TableSeating from "../../Components/TableSeating"
import Sketch from "../../Components/Sketch"
import SeatLegend from "../../Components/SeatLegend"

// the seat map of the chosen room. The seats are only a wish, the library gives the seats when the request is allocated
const SeatPicker = ({ seatMap, chosenSeats, groupSize, onToggle, onClear }) => {
  // what a square looks like: no seat, a free seat, a taken seat or a seat the student chose
  const getCell = (row, col) => {
    const seat = findSeat(seatMap.seats, row, col)
    if (seat === null) {
      return { state: "empty", label: "" }
    }
    if (seat.taken) {
      return { state: "taken", label: seat.label }
    }
    if (chosenSeats.includes(seat.label)) {
      return { state: "chosen", label: seat.label }
    }
    return { state: "free", label: seat.label }
  }

  const handleCellClick = (row, col) => {
    const seat = findSeat(seatMap.seats, row, col)
    if (seat !== null && !seat.taken) {
      onToggle(seat.label)
    }
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-center gap-3">
        <Sketch name="shelf" className="h-9 text-muted" />
        <p className="font-mono text-[11px] uppercase tracking-widest text-muted">Bookshelves</p>
      </div>

      <div className="mt-3 flex flex-1 items-center justify-center rounded-2xl bg-cream/70 p-4 sm:p-6">
        <TableSeating rows={seatMap.rows} cols={seatMap.cols} getCell={getCell} onCellClick={handleCellClick} />
      </div>

      <div className="mt-4 border-t border-line pt-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-sm font-bold">Seats info</h3>
          <SeatLegend />
        </div>
        <p className="mt-3 text-sm text-muted">
          Your group has {groupSize} {groupSize === 1 ? "person" : "people"}. Click a free seat to choose it. Your seats
          are only a wish: if a higher priority request takes one, you get the nearest free seats.
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          <p className="text-sm font-semibold">
            {chosenSeats.length === 0
              ? "No seats chosen. The library will choose seats for you."
              : "Chosen: " + chosenSeats.join(", ") + " (" + chosenSeats.length + " of " + groupSize + ")"}
          </p>
          {chosenSeats.length > 0 && (
            <Button variant="soft" onClick={onClear} className="px-4! py-1.5! text-xs!">
              Clear my choice
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}

export default SeatPicker
