import axios from "axios"

// in development the backend runs on port 3000, after the build Express serves the site, so /api is enough
const baseURL = import.meta.env.VITE_API_URL || (import.meta.env.DEV ? "http://localhost:3000/api" : "/api")

const api = axios.create({ baseURL })

// every request carries the token, if there is one
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token")
  if (token) {
    config.headers.Authorization = "Bearer " + token
  }
  return config
})

// token expired or not valid -> logout and go to the login page
// (a wrong password on the login page has no token, so it does not come here)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401 && localStorage.getItem("token")) {
      localStorage.removeItem("token")
      localStorage.removeItem("currentUser")
      window.location.href = "/login"
    }
    return Promise.reject(error)
  }
)

// getErrorMessage => the message the server sent, or a plain text when the server is not reachable
export const getErrorMessage = (error) => {
  if (error.response && error.response.data && error.response.data.message) {
    return error.response.data.message
  }
  return "Server not reachable"
}

export default api
