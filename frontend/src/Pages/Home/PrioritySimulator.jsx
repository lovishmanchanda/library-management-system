import { useState } from "react"
import { courseDurations } from "../../constants/courses"
import { purposeLabels } from "../../constants/labels"
import Reveal from "../../Components/Reveal"
import CountUp from "../../Components/CountUp"
import SelectField from "../../Components/SelectField"
import Button from "../../Components/Button"

// a higher tier is always placed before a lower tier
const purposeTiers = {
  job_interview: 5,
  end_semester_exam: 4,
  mid_semester_exam: 3,
  quarterly_test: 2,
  project_work: 2,
  general_study: 1,
}

const roleOptions = [
  { value: "student", label: "Student" },
  { value: "faculty", label: "Faculty" },
  { value: "staff", label: "Library staff" },
]

const purposeOptions = Object.keys(purposeLabels).map((key) => {
  return { value: key, label: purposeLabels[key] }
})

const courseOptions = Object.keys(courseDurations).map((course) => {
  return { value: course, label: course }
})

// the length of the circle line of the gauge (2 x pi x 52)
const circleLength = 326.7
// the highest score: role 15 + reliability 10
const maxScore = 25

// the same rules as the server: role points + reliability points, the purpose gives the tier
const PrioritySimulator = () => {
  const [role, setRole] = useState("student")
  const [course, setCourse] = useState("B.Tech")
  const [semester, setSemester] = useState("4")
  const [purpose, setPurpose] = useState("general_study")
  const [strikes, setStrikes] = useState(0)

  const semesterOptions = []
  for (let i = 1; i <= courseDurations[course]; i++) {
    semesterOptions.push({ value: String(i), label: "Semester " + i })
  }

  // the course has other semesters, so we start again at semester 1
  const handleCourseChange = (e) => {
    setCourse(e.target.value)
    setSemester("1")
  }

  let roleScore
  if (role === "faculty") {
    roleScore = 15
  } else if (role === "staff") {
    roleScore = 10
  } else {
    roleScore = Math.min(10, (Number(semester) / courseDurations[course]) * 10)
    roleScore = Math.round(roleScore * 10) / 10
  }
  const reliabilityScore = Math.max(0, 10 - 3 * strikes)
  const score = roleScore + reliabilityScore
  const offset = circleLength * (1 - score / maxScore)

  return (
    <section id="engine" className="mx-auto mt-20 max-w-6xl px-4">
      <div className="grid items-center gap-10 rounded-3xl bg-blush p-6 sm:p-10 lg:grid-cols-2">
        <Reveal from="left">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand">Priority score</p>
          <h2 className="mt-2 text-3xl font-bold">How your score is calculated.</h2>
          <p className="mt-4 text-muted">
            The requests of a day are ranked by purpose first: a job interview comes before general study. Inside the
            same purpose the score decides. It is your role (up to 15 points) plus your reliability (10 points, minus
            3 for every no-show in the last 90 days).
          </p>
        </Reveal>

        <Reveal from="right" delay={100}>
          <div className="rounded-2xl border border-line bg-white p-5 sm:p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <SelectField label="Your role" name="simRole" value={role} onChange={(e) => setRole(e.target.value)} options={roleOptions} />
              <SelectField label="Purpose" name="simPurpose" value={purpose} onChange={(e) => setPurpose(e.target.value)} options={purposeOptions} />
              {role === "student" && (
                <>
                  <SelectField label="Course" name="simCourse" value={course} onChange={handleCourseChange} options={courseOptions} />
                  <SelectField label="Semester" name="simSemester" value={semester} onChange={(e) => setSemester(e.target.value)} options={semesterOptions} />
                </>
              )}
            </div>

            <div className="mt-6 flex items-center gap-5">
              <div className="relative h-28 w-28 shrink-0">
                <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" aria-hidden="true">
                  <circle cx="60" cy="60" r="52" fill="none" strokeWidth="10" className="stroke-cream" />
                  <circle
                    cx="60"
                    cy="60"
                    r="52"
                    fill="none"
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray={circleLength}
                    strokeDashoffset={offset}
                    className="stroke-brand transition-all duration-700 ease-out motion-reduce:transition-none"
                  />
                </svg>
                <span className="absolute inset-0 flex items-center justify-center text-2xl font-extrabold">
                  <CountUp value={score} decimals={1} />
                </span>
              </div>
              <div className="text-sm">
                <p className="font-semibold">Score = {roleScore} (role) + {reliabilityScore} (reliability)</p>
                <p className="mt-1 text-muted">
                  Purpose tier {purposeTiers[purpose]} of 5. A higher tier is always placed first.
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-cream px-4 py-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide">No-show strikes</p>
                <p className="text-xs text-muted">
                  {strikes} {strikes === 1 ? "strike" : "strikes"} in the last 90 days
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="danger" onClick={() => setStrikes(strikes + 1)} className="px-4! py-1.5!">
                  +1 strike
                </Button>
                <Button variant="outline" onClick={() => setStrikes(0)} className="px-4! py-1.5!">
                  Clear
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export default PrioritySimulator
