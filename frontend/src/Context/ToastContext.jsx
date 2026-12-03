import { createContext, useState } from "react"
import Toast from "../Components/Toast"

export const ToastContext = createContext()

const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([])

  const removeToast = (id) => {
    setToasts((old) => old.filter((toast) => toast.id !== id))
  }

  // type is "success", "error" or "info". The toast goes away by itself after 2 seconds
  const showToast = (message, type = "info") => {
    const id = Date.now() + Math.random()
    // only the last 3 toasts stay on the screen
    setToasts((old) => [...old.slice(-2), { id, message, type }])
    setTimeout(() => removeToast(id), 2000)
  }

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <Toast toasts={toasts} onClose={removeToast} />
    </ToastContext.Provider>
  )
}

export default ToastProvider
