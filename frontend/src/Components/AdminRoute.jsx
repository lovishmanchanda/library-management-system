import { useContext } from "react"
import { Navigate } from "react-router-dom"
import { AuthContext } from "../Context/AuthContext"

// the admin panel is only for the admin role (the server checks it again for every request)
const AdminRoute = ({ children }) => {
  const { user, isAdmin } = useContext(AuthContext)

  if (!user) {
    return <Navigate to="/login" replace />
  }
  if (!isAdmin) {
    return <Navigate to="/" replace />
  }
  return children
}

export default AdminRoute
