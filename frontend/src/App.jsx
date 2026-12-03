import { Routes, Route, Navigate } from "react-router-dom"
import Layout from "./Components/Layout"
import ProtectedRoute from "./Components/ProtectedRoute"
import GuestRoute from "./Components/GuestRoute"
import AdminRoute from "./Components/AdminRoute"
import HomePage from "./Pages/HomePage"
import LoginPage from "./Pages/LoginPage"
import SignUpPage from "./Pages/SignUpPage"
import BookingPage from "./Pages/BookingPage"
import MyBookingsPage from "./Pages/MyBookingsPage"
import ProfilePage from "./Pages/ProfilePage"
import AboutPage from "./Pages/AboutPage"
import NotFoundPage from "./Pages/NotFoundPage"
import AdminPage from "./Pages/Admin/AdminPage"
import DashboardTab from "./Pages/Admin/DashboardTab"
import ReservationsTab from "./Pages/Admin/ReservationsTab"
import ResourcesTab from "./Pages/Admin/ResourcesTab"
import UsersTab from "./Pages/Admin/UsersTab"
import AllocationTab from "./Pages/Admin/AllocationTab"
import SettingsTab from "./Pages/Admin/SettingsTab"

const App = () => {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/login" element={<GuestRoute><LoginPage /></GuestRoute>} />
        <Route path="/signup" element={<GuestRoute><SignUpPage /></GuestRoute>} />
        <Route path="/booking" element={<ProtectedRoute><BookingPage /></ProtectedRoute>} />
        <Route path="/my-bookings" element={<ProtectedRoute><MyBookingsPage /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />

        <Route path="/admin" element={<AdminRoute><AdminPage /></AdminRoute>}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<DashboardTab />} />
          <Route path="reservations" element={<ReservationsTab />} />
          <Route path="resources" element={<ResourcesTab />} />
          <Route path="users" element={<UsersTab />} />
          <Route path="allocation" element={<AllocationTab />} />
          <Route path="settings" element={<SettingsTab />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

export default App
