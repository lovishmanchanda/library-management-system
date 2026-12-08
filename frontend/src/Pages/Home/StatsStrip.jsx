import Reveal from "../../Components/Reveal"
import CountUp from "../../Components/CountUp"
import Icon from "../../Components/Icon"

// three numbers for the logged in user. They come from the server
const StatsStrip = ({ seatCount, priorityScore, strikes }) => {
  return (
    <section className="mx-auto max-w-6xl px-4">
      <div className="grid gap-4 sm:grid-cols-3">
        <Reveal>
          <div className="flex items-center gap-4 rounded-2xl border border-line bg-white p-5">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blush text-brand">
              <Icon name="chair" size={24} />
            </span>
            <div>
              <p className="text-2xl font-extrabold text-brand">
                <CountUp value={seatCount} />
              </p>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">Seats in the library</p>
            </div>
          </div>
        </Reveal>
        <Reveal delay={100}>
          <div className="flex items-center gap-4 rounded-2xl border border-line bg-white p-5">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blush text-brand">
              <Icon name="star" size={24} />
            </span>
            <div>
              <p className="text-2xl font-extrabold text-brand">
                <CountUp value={priorityScore} decimals={1} /> pts
              </p>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">Your priority score</p>
            </div>
          </div>
        </Reveal>
        <Reveal delay={200}>
          <div className="flex items-center gap-4 rounded-2xl border border-line bg-white p-5">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blush text-brand">
              <Icon name="alert" size={24} />
            </span>
            <div>
              <p className="text-2xl font-extrabold text-brand">
                <CountUp value={strikes} /> {strikes === 1 ? "strike" : "strikes"}
              </p>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted">No-show history</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default StatsStrip
