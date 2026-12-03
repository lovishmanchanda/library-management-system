import { useContext, useEffect, useState } from "react"
import { Link, NavLink, useNavigate } from "react-router-dom"
import { AuthContext } from "../Context/AuthContext"
import { ToastContext } from "../Context/ToastContext"
import { roleLabels } from "../constants/labels"

const linkStyle = ({ isActive }) =>
  "rounded-full px-3 py-1.5 text-sm font-medium transition " +
  (isActive ? "bg-brand text-white" : "text-ink hover:bg-blush")

const Header = () => {
  const { user, isAdmin, logout } = useContext(AuthContext)
  const { showToast } = useContext(ToastContext)
  const navigate = useNavigate()

  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  // a thin border and a blur appear when the page is scrolled
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleLogout = () => {
    logout()
    setMenuOpen(false)
    showToast("Logged out", "success")
    navigate("/")
  }

  const closeMenu = () => setMenuOpen(false)

  let strikes = 0
  let initial = ""
  if (user) {
    strikes = user.noShowCount || 0
    initial = user.name ? user.name.charAt(0).toUpperCase() : "U"
  }

  return (
    <header
      className={
        "sticky top-0 z-30 border-b transition-colors " +
        (scrolled ? "border-line bg-paper/90 backdrop-blur" : "border-transparent bg-paper")
      }
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <Link to="/" className="flex items-center gap-2 text-lg font-bold text-brand" onClick={closeMenu}>
          <img src="/favicon.svg" alt="" className="h-7 w-7" />
          Atlas Room
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          <NavLink to="/" end className={linkStyle}>
            Home
          </NavLink>
          {user && (
            <>
              <NavLink to="/booking" className={linkStyle}>
                Reserve a seat
              </NavLink>
              <NavLink to="/my-bookings" className={linkStyle}>
                My bookings
              </NavLink>
              <NavLink to="/profile" className={linkStyle}>
                Profile
              </NavLink>
            </>
          )}
          {isAdmin && (
            <NavLink to="/admin" className={linkStyle}>
              Admin
            </NavLink>
          )}
          <NavLink to="/about" className={linkStyle}>
            About
          </NavLink>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <>
              <div className="flex items-center gap-2" title="Signed in user">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand text-sm font-bold text-white">
                  {initial}
                </span>
                <div className="leading-tight">
                  <p className="text-xs font-semibold">{user.name}</p>
                  <p className="font-mono text-[10px] uppercase text-muted">
                    {strikes} {strikes === 1 ? "strike" : "strikes"} · {roleLabels[user.role] || user.role}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-full border border-line px-4 py-1.5 text-sm font-semibold hover:bg-blush"
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="rounded-full px-4 py-1.5 text-sm font-semibold hover:bg-blush">
                Log in
              </Link>
              <Link
                to="/signup"
                className="rounded-full bg-brand px-4 py-1.5 text-sm font-semibold text-white hover:bg-brand-dark"
              >
                Sign up
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          aria-label="Open menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-line md:hidden"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-line bg-paper px-4 pb-4 md:hidden">
          <nav aria-label="Mobile" className="flex flex-col gap-1 py-3">
            <NavLink to="/" end className={linkStyle} onClick={closeMenu}>
              Home
            </NavLink>
            {user && (
              <>
                <NavLink to="/booking" className={linkStyle} onClick={closeMenu}>
                  Reserve a seat
                </NavLink>
                <NavLink to="/my-bookings" className={linkStyle} onClick={closeMenu}>
                  My bookings
                </NavLink>
                <NavLink to="/profile" className={linkStyle} onClick={closeMenu}>
                  Profile
                </NavLink>
              </>
            )}
            {isAdmin && (
              <NavLink to="/admin" className={linkStyle} onClick={closeMenu}>
                Admin
              </NavLink>
            )}
            <NavLink to="/about" className={linkStyle} onClick={closeMenu}>
              About
            </NavLink>
          </nav>

          {user ? (
            <div className="flex items-center justify-between gap-3 border-t border-line pt-3">
              <div>
                <p className="text-sm font-semibold">{user.name}</p>
                <p className="font-mono text-[10px] uppercase text-muted">
                  {strikes} {strikes === 1 ? "strike" : "strikes"} · {roleLabels[user.role] || user.role}
                </p>
              </div>
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-full border border-line px-4 py-1.5 text-sm font-semibold"
              >
                Log out
              </button>
            </div>
          ) : (
            <div className="flex gap-2 border-t border-line pt-3">
              <Link to="/login" onClick={closeMenu} className="flex-1 rounded-full border border-line py-2 text-center text-sm font-semibold">
                Log in
              </Link>
              <Link to="/signup" onClick={closeMenu} className="flex-1 rounded-full bg-brand py-2 text-center text-sm font-semibold text-white">
                Sign up
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  )
}

export default Header
