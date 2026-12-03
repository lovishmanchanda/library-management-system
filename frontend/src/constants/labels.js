// the texts shown for the values saved in the database

export const purposeLabels = {
  job_interview: "Job interview",
  end_semester_exam: "End semester exam",
  mid_semester_exam: "Mid semester exam",
  quarterly_test: "Quarterly test",
  project_work: "Project work",
  general_study: "General study",
}

export const statusLabels = {
  pending: "Pending (waiting for the allocation)",
  confirmed: "Confirmed",
  unallocated: "Not allocated",
  waitlisted: "Waitlisted",
  waiting: "Waiting",
  bumped: "Bumped",
  cancelled: "Cancelled",
  completed: "Completed",
  no_show: "No-show",
}

export const roleLabels = {
  student: "Student",
  faculty: "Faculty",
  librarian: "Librarian",
  admin: "Admin",
}

export const examKindLabels = {
  mid_semester_exam: "Mid semester exam",
  end_semester_exam: "End semester exam",
  other: "Other",
}

// the types the backend allows for a new resource
export const resourceTypes = [
  { value: "study room", label: "Study room" },
  { value: "discussion_room", label: "Discussion room" },
  { value: "carrel", label: "Carrel" },
  { value: "computer station", label: "Computer station" },
  { value: "seminar hall", label: "Seminar hall" },
  { value: "community study hall", label: "Community study hall" },
  { value: "reading pod", label: "Reading pod" },
]
