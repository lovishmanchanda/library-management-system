import { NavLink, Outlet } from "react-router-dom"
import Icon from "../../Components/Icon"

const tabStyle = ({ isActive }) =>
  "flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-1.5 text-sm font-medium transition " +
  (isActive ? "bg-brand text-white" : "bg-blush text-ink hover:bg-peach")

// the tabs of the admin panel. The chosen tab is shown below by the Outlet
const AdminPage = () => {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <p className="text-xs font-semibold uppercase tracking-widest text-brand">Library staff</p>
      <h1 className="mt-1 text-3xl font-bold">Library control room</h1>

      <nav aria-label="Admin" className="mt-6 flex gap-2 overflow-x-auto pb-1">
        <NavLink to="/admin/dashboard" className={tabStyle}>
          <Icon name="chart" size={16} />
          Dashboard
        </NavLink>
        <NavLink to="/admin/reservations" className={tabStyle}>
          <Icon name="calendar" size={16} />
          Reservations
        </NavLink>
        <NavLink to="/admin/resources" className={tabStyle}>
          <Icon name="door" size={16} />
          Resources
        </NavLink>
        <NavLink to="/admin/users" className={tabStyle}>
          <Icon name="users" size={16} />
          Users
        </NavLink>
        <NavLink to="/admin/allocation" className={tabStyle}>
          <Icon name="grid" size={16} />
          Allocation
        </NavLink>
        <NavLink to="/admin/settings" className={tabStyle}>
          <Icon name="sliders" size={16} />
          Settings
        </NavLink>
      </nav>

      <div className="mt-8">
        <Outlet />
      </div>
    </div>
  )
}

export default AdminPage
