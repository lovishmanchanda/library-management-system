import { useContext } from "react"
import { Navigate } from "react-router-dom"
import { AuthContext } from "../Context/AuthContext"

// login and sign up pages are not for users who are already logged in
const GuestRoute = ({ children }) => {
  const { user } = useContext(AuthContext)

  if (user) {
    return <Navigate to="/" replace />
  }
  return children
}

export default GuestRoute
