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

// the sign up has two steps: first the account, then the details of the student
const SignUpPage = () => {
  const { showToast } = useContext(ToastContext)
  const navigate = useNavigate()

  const [step, setStep] = useState(1)
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [studentId, setStudentId] = useState("")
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

  // step 1: name, email and password
  const checkStepOne = () => {
    const newErrors = {}
    if (name.trim() === "") {
      newErrors.name = "Full name is required"
    }
    if (email.trim() === "") {
      newErrors.email = "Email is required"
    } else if (!email.includes("@")) {
      newErrors.email = "Enter a valid email"
    }
    if (password.length < 8) {
      newErrors.password = "At least 8 characters"
    }
    if (confirmPassword !== password) {
      newErrors.confirmPassword = "Passwords do not match"
    }
    return newErrors
  }

  // step 2: student id, course and semester
  const checkStepTwo = () => {
    const newErrors = {}
    if (studentId.trim() === "") {
      newErrors.studentId = "Student ID is required"
    }
    if (course === "") {
      newErrors.course = "Select your course"
    }
    if (course !== "" && semester === "") {
      newErrors.semester = "Select your semester"
    }
    return newErrors
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    // the first step only checks its fields and goes on
    if (step === 1) {
      const stepOneErrors = checkStepOne()
      setErrors(stepOneErrors)
      if (Object.keys(stepOneErrors).length === 0) {
        setStep(2)
      }
      return
    }

    const stepTwoErrors = checkStepTwo()
    setErrors(stepTwoErrors)
    if (Object.keys(stepTwoErrors).length > 0) {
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
      setStep(1)
    } finally {
      setLoading(false)
    }
  }

  const handleBack = () => {
    setErrors({})
    setStep(1)
  }

  return (
    <AuthCard
      title="Create your account"
      subtitle="Join Atlas Room to request rooms and seats."
      footer={
        <>
          Already have an account?{" "}
          <Link to="/login" className="font-semibold text-brand hover:underline">
            Log in
          </Link>
        </>
      }
    >
      <div className="mb-6">
        <div className="flex gap-2">
          <span className="h-1.5 flex-1 rounded-full bg-brand"></span>
          <span className={"h-1.5 flex-1 rounded-full " + (step === 2 ? "bg-brand" : "bg-line")}></span>
        </div>
        <p className="mt-2 font-mono text-xs text-muted">
          Step {step} of 2: {step === 1 ? "your account" : "your studies"}
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {step === 1 && (
          <>
            <InputField
              label="Full name"
              name="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              error={errors.name}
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
            <div className="grid items-start gap-5 sm:grid-cols-2">
              <PasswordInput
                label="Password"
                name="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="8+ characters"
                error={errors.password}
              />
              <PasswordInput
                label="Confirm password"
                name="confirmPassword"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Type it again"
                error={errors.confirmPassword}
              />
            </div>
            <Button type="submit" className="w-full py-3!">
              Continue →
            </Button>
          </>
        )}

        {step === 2 && (
          <>
            <InputField
              label="Student ID"
              name="studentId"
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              placeholder="Enter your student ID"
              error={errors.studentId}
            />
            <div className="grid items-start gap-5 sm:grid-cols-2">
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
            </div>
            <div className="flex gap-3">
              <Button variant="soft" onClick={handleBack} className="py-3!">
                ← Back
              </Button>
              <Button type="submit" loading={loading} className="flex-1 py-3!">
                {loading ? "Creating account..." : "Create account"}
              </Button>
            </div>
          </>
        )}
      </form>
    </AuthCard>
  )
}

export default SignUpPage
