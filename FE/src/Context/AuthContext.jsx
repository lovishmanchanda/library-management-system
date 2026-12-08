import { createContext, useState } from "react"

export const AuthContext = createContext()

// the user saved in localStorage is only for showing the name, the server checks every permission
const getSavedUser = () => {
  try {
    return JSON.parse(localStorage.getItem("currentUser"))
  } catch {
    return null
  }
}

const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem("token"))
  const [user, setUser] = useState(getSavedUser())

  const login = (newToken, newUser) => {
    localStorage.setItem("token", newToken)
    localStorage.setItem("currentUser", JSON.stringify(newUser))
    setToken(newToken)
    setUser(newUser)
  }

  const logout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("currentUser")
    setToken(null)
    setUser(null)
  }

  // used after the profile page loads fresh data from the server
  const updateUser = (newUser) => {
    localStorage.setItem("currentUser", JSON.stringify(newUser))
    setUser(newUser)
  }

  const isAdmin = user !== null && user.role === "admin"

  return (
    <AuthContext.Provider value={{ token, user, isAdmin, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export default AuthProvider
