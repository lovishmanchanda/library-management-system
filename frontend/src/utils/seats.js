// find the seat that sits in a square of the grid, or null when there is no seat there
export const findSeat = (seats, row, col) => {
  for (let i = 0; i < seats.length; i++) {
    if (seats[i].row === row && seats[i].col === col) {
      return seats[i]
    }
  }
  return null
}
