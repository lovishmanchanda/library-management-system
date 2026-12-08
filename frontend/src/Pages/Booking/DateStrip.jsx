import { useState } from "react"
import { getToday } from "../../utils/dates"

// "2026-12-03" plus a number of days
const addDays = (dateString, days) => {
  const date = new Date(dateString + "T00:00:00")
  date.setDate(date.getDate() + days)
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")
  return date.getFullYear() + "-" + month + "-" + day
}

// seven days to pick from. The arrows show the week before and the week after
const DateStrip = ({ date, onPick }) => {
  const [weekStart, setWeekStart] = useState(getToday())

  const days = []
  for (let i = 0; i < 7; i++) {
    days.push(addDays(weekStart, i))
  }
  const canGoBack = weekStart > getToday()

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={() => setWeekStart(addDays(weekStart, -7))}
        disabled={!canGoBack}
        aria-label="Previous week"
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-cream hover:bg-blush disabled:opacity-40"
      >
        ‹
      </button>

      <div className="grid flex-1 grid-cols-7 gap-1.5 sm:gap-2">
        {days.map((day) => {
          const dayDate = new Date(day + "T00:00:00")
          return (
            <button
              key={day}
              type="button"
              onClick={() => onPick(day)}
              aria-pressed={date === day}
              className={
                "rounded-xl border py-2 text-center transition " +
                (date === day ? "border-brand bg-brand text-white" : "border-line bg-cream hover:border-brand")
              }
            >
              <span className="block text-base font-semibold sm:text-lg">{String(dayDate.getDate()).padStart(2, "0")}</span>
              <span className="block font-mono text-[10px] sm:text-xs">{dayDate.toLocaleDateString("en-US", { weekday: "short" })}</span>
            </button>
          )
        })}
      </div>

      <button
        type="button"
        onClick={() => setWeekStart(addDays(weekStart, 7))}
        aria-label="Next week"
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-cream hover:bg-blush"
      >
        ›
      </button>
    </div>
  )
}

export default DateStrip
