// the seats drawn as a library floor: study tables with a chair on every side, not rows like in a cinema.
// It works with the same data as the seat grid: getCell(row, col) gives {state, label}, onCellClick(row, col) is called on a click
// two rows of the grid make one band of tables. The upper row sits above the table, the lower row below it

const chairColors = {
  free: "border-line bg-cream hover:border-brand",
  taken: "cursor-not-allowed border-ink bg-ink text-white/60",
  chosen: "border-ink bg-peach",
}

// a run of columns is cut into tables of at most 3 chairs per side, as even as possible
const cutRun = (start, length) => {
  const tableCount = Math.ceil(length / 3)
  const base = Math.floor(length / tableCount)
  const extra = length % tableCount
  const tables = []
  let column = start
  for (let i = 0; i < tableCount; i++) {
    const size = base + (i < extra ? 1 : 0)
    tables.push({ start: column, size })
    column = column + size
  }
  return tables
}

const TableSeating = ({ rows, cols, getCell, onCellClick }) => {
  // a small room gets bigger chairs, so the plan does not look lost
  const chairSize = cols <= 5 ? "h-12 w-12 sm:h-14 sm:w-14 sm:text-sm" : "h-10 w-10 sm:h-12 sm:w-12 sm:text-xs"
  let tableNumber = 0
  const bands = []

  for (let upper = 0; upper < rows; upper += 2) {
    const lower = upper + 1 < rows ? upper + 1 : null

    // the columns that have a seat in this band. An empty column is an aisle
    const tables = []
    let runStart = -1
    for (let col = 0; col <= cols; col++) {
      let hasSeat = false
      if (col < cols) {
        hasSeat = getCell(upper, col).state !== "empty" || (lower !== null && getCell(lower, col).state !== "empty")
      }
      if (hasSeat && runStart === -1) {
        runStart = col
      }
      if (!hasSeat && runStart !== -1) {
        tables.push(...cutRun(runStart, col - runStart))
        runStart = -1
      }
    }

    bands.push({ upper, lower, tables })
  }

  // one chair. The back of the chair is on the outside of the table
  const drawChair = (row, col, top) => {
    const cell = getCell(row, col)
    if (cell.state === "empty") {
      return <span key={col} className={chairSize}></span>
    }
    const shape = top ? "rounded-t-2xl rounded-b-md" : "rounded-b-2xl rounded-t-md"
    return (
      <button
        key={col}
        type="button"
        disabled={cell.state === "taken"}
        title={cell.label}
        onClick={() => onCellClick(row, col)}
        className={"border text-[10px] font-semibold transition " + chairSize + " " + shape + " " + chairColors[cell.state]}
      >
        {cell.label}
      </button>
    )
  }

  const drawChairs = (row, table, top) => {
    const chairs = []
    for (let col = table.start; col < table.start + table.size; col++) {
      chairs.push(drawChair(row, col, top))
    }
    return <div className="flex justify-center gap-2">{chairs}</div>
  }

  return (
    <div className="space-y-7">
      {bands.map((band) => (
        <div key={band.upper} className="flex flex-wrap justify-center gap-x-8 gap-y-7">
          {band.tables.map((table) => {
            tableNumber = tableNumber + 1
            return (
              <div key={table.start} className="inline-flex flex-col gap-1">
                {drawChairs(band.upper, table, true)}
                <div className="flex h-9 items-center justify-center rounded-lg border border-line bg-blush font-mono text-[10px] text-muted sm:h-10">
                  Table {tableNumber}
                </div>
                {band.lower !== null && drawChairs(band.lower, table, false)}
              </div>
            )
          })}
        </div>
      ))}
    </div>
  )
}

export default TableSeating
