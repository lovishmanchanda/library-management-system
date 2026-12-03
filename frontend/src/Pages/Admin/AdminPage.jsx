import { NavLink, Outlet } from "react-router-dom"

const tabStyle = ({ isActive }) =>
  "rounded-full px-4 py-1.5 text-sm font-medium " + (isActive ? "bg-brand text-white" : "bg-blush text-ink hover:bg-peach")

// the tabs of the admin panel, the chosen tab is shown below by the Outlet
const AdminPage = () => {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-bold">Admin panel</h1>

      <nav aria-label="Admin" className="mt-6 flex flex-wrap gap-2">
        <NavLink to="/admin/dashboard" className={tabStyle}>Dashboard</NavLink>
        <NavLink to="/admin/reservations" className={tabStyle}>Reservations</NavLink>
        <NavLink to="/admin/resources" className={tabStyle}>Resources</NavLink>
        <NavLink to="/admin/users" className={tabStyle}>Users</NavLink>
        <NavLink to="/admin/allocation" className={tabStyle}>Allocation</NavLink>
        <NavLink to="/admin/settings" className={tabStyle}>Settings</NavLink>
      </nav>

      <div className="mt-8">
        <Outlet />
      </div>
    </div>
  )
}

export default AdminPage
