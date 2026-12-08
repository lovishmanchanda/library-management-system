import { useContext, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import api, { getErrorMessage } from "../api/axios"
import { AuthContext } from "../Context/AuthContext"
import { ToastContext } from "../Context/ToastContext"
import AuthCard from "../Components/AuthCard"
import InputField from "../Components/InputField"
import PasswordInput from "../Components/PasswordInput"
import Button from "../Components/Button"

const LoginPage = () => {
  const { login } = useContext(AuthContext)
  const { showToast } = useContext(ToastContext)
  const navigate = useNavigate()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()

    // check the fields first, the server checks the password
    const newErrors = {}
    if (email.trim() === "") {
      newErrors.email = "Email is required"
    } else if (!email.includes("@")) {
      newErrors.email = "Enter a valid email"
    }
    if (password === "") {
      newErrors.password = "Password is required"
    }
    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) {
      return
    }

    setLoading(true)
    try {
      const response = await api.post("/auth/login", { email: email.trim(), password })
      login(response.data.token, response.data.user)
      showToast("Login successful", "success")
      navigate("/")
    } catch (error) {
      showToast(getErrorMessage(error), "error")
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthCard
      title="Welcome back"
      subtitle="Log in to reserve rooms and seats."
      footer={
        <>
          New here?{" "}
          <Link to="/signup" className="font-semibold text-brand hover:underline">
            Create an account
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <InputField
          label="Email address"
          name="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@university.edu"
          error={errors.email}
        />
        <PasswordInput
          label="Password"
          name="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Your password"
          error={errors.password}
        />
        <Button type="submit" loading={loading} className="w-full py-3!">
          {loading ? "Logging in..." : "Log in"}
        </Button>
      </form>
    </AuthCard>
  )
}

export default LoginPage
