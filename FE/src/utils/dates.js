// today as YYYY-MM-DD in the local time of the browser
export const getToday = () => {
  const now = new Date()
  const month = String(now.getMonth() + 1).padStart(2, "0")
  const day = String(now.getDate()).padStart(2, "0")
  return now.getFullYear() + "-" + month + "-" + day
}

// "2026-12-07" => "Mon, 7 Dec 2026"
export const formatDate = (dateString) => {
  if (!dateString) {
    return ""
  }
  const date = new Date(dateString + "T00:00:00")
  return date.toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  })
}

// a full time stamp from the server => "7 Dec 2026, 10:30"
export const formatDateTime = (value) => {
  if (!value) {
    return ""
  }
  return new Date(value).toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })
}
