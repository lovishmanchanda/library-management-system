import { useContext } from "react"
import { Link } from "react-router-dom"
import { AuthContext } from "../../Context/AuthContext"
import Reveal from "../../Components/Reveal"
import Sketch from "../../Components/Sketch"
import Icon from "../../Components/Icon"
import NextBookingBar from "./NextBookingBar"

const HeroSection = ({ nextBooking, loading, error }) => {
  const { user } = useContext(AuthContext)

  return (
    <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 pb-10 pt-8 lg:grid-cols-2 lg:pt-14">
      <div>
        <Reveal>
          <span className="inline-flex items-center gap-2 rounded-full bg-blush px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-brand">
            <Icon name="library" size={16} />
            Fair seat allocation
          </span>
        </Reveal>
        <Reveal delay={100}>
          <h1 className="mt-5 text-4xl font-extrabold leading-tight sm:text-5xl">
            Find your corner. Open your next <span className="text-brand">chapter.</span>
          </h1>
        </Reveal>
        <Reveal delay={200}>
          <p className="mt-5 max-w-lg text-muted">
            Reserve a place among the shelves, whether you are reading deeply, meeting quietly, or writing toward
            tomorrow. In exam weeks the requests are ranked by purpose and priority score, so the seats go where they
            matter most.
          </p>
        </Reveal>
        <Reveal delay={300} className="mt-6 max-w-lg">
          {user ? (
            <NextBookingBar booking={nextBooking} loading={loading} error={error} />
          ) : (
            <NextBookingBar booking={null} loading={false} error="" />
          )}
        </Reveal>
        <Reveal delay={400} className="mt-6 flex flex-wrap gap-3">
          {user ? (
            <>
              <Link to="/booking" className="rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-dark">
                Reserve a seat
              </Link>
              <Link to="/my-bookings" className="rounded-full border border-brand px-6 py-3 text-sm font-semibold text-brand hover:bg-blush">
                My bookings
              </Link>
            </>
          ) : (
            <>
              <Link to="/login" className="rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-dark">
                Log in
              </Link>
              <Link to="/signup" className="rounded-full border border-brand px-6 py-3 text-sm font-semibold text-brand hover:bg-blush">
                Sign up
              </Link>
            </>
          )}
        </Reveal>
      </div>

      <Reveal from="none" delay={300}>
        <div className="rounded-3xl bg-cream p-6 sm:p-10">
          <Sketch name="student" className="mx-auto w-full max-w-md text-ink" />
        </div>
      </Reveal>
    </section>
  )
}

export default HeroSection
