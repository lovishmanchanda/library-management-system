import { useContext, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import api, { getErrorMessage } from "../api/axios"
import { ToastContext } from "../Context/ToastContext"
import { courseDurations } from "../constants/courses"
import AuthCard from "../Components/AuthCard"
import InputField from "../Components/InputField"
import SelectField from "../Components/SelectField"
import PasswordInput from "../Components/PasswordInput"
import Button from "../Components/Button"

const SignUpPage = () => {
  const { showToast } = useContext(ToastContext)
  const navigate = useNavigate()

  const [name, setName] = useState("")
  const [studentId, setStudentId] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [course, setCourse] = useState("")
  const [semester, setSemester] = useState("")
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  // the list of courses, and the semesters of the chosen course
  const courseOptions = Object.keys(courseDurations).map((courseName) => {
    return { value: courseName, label: courseName }
  })
  const semesterOptions = []
  if (course !== "") {
    for (let i = 1; i <= courseDurations[course]; i++) {
      semesterOptions.push({ value: String(i), label: "Semester " + i })
    }
  }

  // a new course has other semesters, so the old semester is cleared
  const handleCourseChange = (e) => {
    setCourse(e.target.value)
    setSemester("")
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const newErrors = {}
    if (name.trim() === "") {
      newErrors.name = "Full name is required"
    }
    if (studentId.trim() === "") {
      newErrors.studentId = "Student ID is required"
    }
    if (email.trim() === "") {
      newErrors.email = "Email is required"
    } else if (!email.includes("@")) {
      newErrors.email = "Enter a valid email"
    }
    if (password.length < 8) {
      newErrors.password = "Password must be at least 8 characters"
    }
    if (confirmPassword !== password) {
      newErrors.confirmPassword = "Passwords do not match"
    }
    if (course === "") {
      newErrors.course = "Select your course"
    }
    if (course !== "" && semester === "") {
      newErrors.semester = "Select your semester"
    }
    setErrors(newErrors)
    if (Object.keys(newErrors).length > 0) {
      return
    }

    setLoading(true)
    try {
      // the server hashes the password and sets the role to student
      await api.post("/auth/signup", {
        name: name.trim(),
        studentId: studentId.trim(),
        email: email.trim(),
        password,
        course,
        semester: Number(semester),
      })
      showToast("Account created, please log in", "success")
      navigate("/login")
    } catch (error) {
      // for example "Email already registered"
      showToast(getErrorMessage(error), "error")
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthCard title="Create your account" subtitle="Join Atlas Room to request rooms and seats.">
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <InputField
          label="Full name"
          name="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your full name"
          error={errors.name}
        />
        <InputField
          label="Student ID"
          name="studentId"
          value={studentId}
          onChange={(e) => setStudentId(e.target.value)}
          placeholder="Enter your student ID"
          error={errors.studentId}
        />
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
          placeholder="At least 8 characters"
          error={errors.password}
        />
        <PasswordInput
          label="Confirm password"
          name="confirmPassword"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          placeholder="Type the password again"
          error={errors.confirmPassword}
        />
        <SelectField
          label="Course"
          name="course"
          value={course}
          onChange={handleCourseChange}
          options={courseOptions}
          placeholder="Select your course"
          error={errors.course}
        />
        <SelectField
          label="Current semester"
          name="semester"
          value={semester}
          onChange={(e) => setSemester(e.target.value)}
          options={semesterOptions}
          placeholder={course === "" ? "Select a course first" : "Select your semester"}
          error={errors.semester}
        />
        <Button type="submit" loading={loading} className="w-full">
          {loading ? "Creating account..." : "Create account"}
        </Button>
      </form>

      <p className="mt-6 text-sm text-muted">
        Already have an account?{" "}
        <Link to="/login" className="font-semibold text-brand hover:underline">
          Log in
        </Link>
      </p>
    </AuthCard>
  )
}

export default SignUpPage
