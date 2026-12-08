import { useContext, useState } from "react"
import { Link } from "react-router-dom"
import api, { getErrorMessage } from "../../api/axios"
import { AuthContext } from "../../Context/AuthContext"
import { ToastContext } from "../../Context/ToastContext"
import Modal from "../../Components/Modal"
import Button from "../../Components/Button"
import SelectField from "../../Components/SelectField"

const subjects = [
  { value: "Seat Hold Request", label: "Seat Hold Request" },
  { value: "Exam Period Priority Inquiry", label: "Exam Period Priority Inquiry" },
  { value: "General Library Desk Support", label: "General Library Desk Support" },
  { value: "Special Accommodation Request", label: "Special Accommodation Request" },
]

// the form that sends a message to the librarians
const ContactModal = ({ onClose }) => {
  const { user } = useContext(AuthContext)
  const { showToast } = useContext(ToastContext)

  const [subject, setSubject] = useState("Seat Hold Request")
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (message.trim() === "") {
      setError("Write your message first")
      return
    }
    setError("")

    setLoading(true)
    try {
      // the server takes the name and email from the account
      await api.post("/messages", { subject, message: message.trim() })
      showToast("Message sent to the library desk", "success")
      onClose()
    } catch (error) {
      showToast(getErrorMessage(error), "error")
    } finally {
      setLoading(false)
    }
  }

  return (
    <Modal title="Contact the library desk" onClose={onClose}>
      {user ? (
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <p className="text-sm text-muted">
            Your message goes to the librarians as {user.name} ({user.email}).
          </p>
          <SelectField label="Subject" name="contactSubject" value={subject} onChange={(e) => setSubject(e.target.value)} options={subjects} />
          <div>
            <label htmlFor="contactMessage" className="mb-1 block text-xs font-semibold uppercase tracking-wide text-muted">
              Message
            </label>
            <textarea
              id="contactMessage"
              rows="4"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write your message here..."
              className={
                "w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm focus:border-brand focus:outline-none " +
                (error ? "border-danger" : "border-line")
              }
            ></textarea>
            {error && <p className="mt-1 text-xs text-danger">{error}</p>}
          </div>
          <Button type="submit" loading={loading} className="w-full">
            {loading ? "Sending..." : "Send message"}
          </Button>
        </form>
      ) : (
        <p className="text-sm text-muted">
          Please{" "}
          <Link to="/login" className="font-semibold text-brand hover:underline">
            log in
          </Link>{" "}
          to send a message to the library desk.
        </p>
      )}
    </Modal>
  )
}

export default ContactModal
