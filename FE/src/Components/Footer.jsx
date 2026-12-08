import { Link } from "react-router-dom"

const Footer = () => {
  return (
    <footer className="mt-20 bg-brand text-cream">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <h3 className="text-lg font-bold">Atlas Room</h3>
          <p className="mt-3 max-w-xs text-sm text-cream/80">
            A library reservation system with fair, priority based allocation of rooms and seats, also in busy exam
            weeks.
          </p>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-widest text-peach">Spaces</h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link to="/booking?type=study room" className="hover:underline">
                Study rooms
              </Link>
            </li>
            <li>
              <Link to="/booking?type=carrel" className="hover:underline">
                Carrels
              </Link>
            </li>
            <li>
              <Link to="/booking?type=seminar hall" className="hover:underline">
                Seminar halls
              </Link>
            </li>
            <li>
              <Link to="/booking?type=discussion_room" className="hover:underline">
                Discussion rooms
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-widest text-peach">Pages</h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link to="/" className="hover:underline">
                Home
              </Link>
            </li>
            <li>
              <Link to="/booking" className="hover:underline">
                Reserve a seat
              </Link>
            </li>
            <li>
              <Link to="/my-bookings" className="hover:underline">
                My bookings
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:underline">
                About us
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-cream/20 py-4 text-center text-xs text-cream/70">
        © 2026 Atlas Room. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer
