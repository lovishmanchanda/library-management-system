import { useContext, useEffect, useState } from "react"
import { useSearchParams } from "react-router-dom"
import api, { getErrorMessage } from "../api/axios"
import { ToastContext } from "../Context/ToastContext"
import { typeOptions, zoneOptions } from "../constants/bookingFilters"
import { getToday } from "../utils/dates"
import PageState from "../Components/PageState"
import Spinner from "../Components/Spinner"
import BookingSteps from "./Booking/BookingSteps"
import DateStrip from "./Booking/DateStrip"
import ResourceFilters from "./Booking/ResourceFilters"
import Suggestions from "./Booking/Suggestions"
import SeatPicker from "./Booking/SeatPicker"
import RoomInfo from "./Booking/RoomInfo"
import WingSwitcher from "./Booking/WingSwitcher"
import BookingForm from "./Booking/BookingForm"

// the address can say ?type=seminar hall or ?zone=Silent Zone. Here we find the matching filter value
const findOption = (options, text) => {
  if (!text) {
    return ""
  }
  const lowerText = text.toLowerCase()
  for (let i = 0; i < options.length; i++) {
    if (options[i].value.toLowerCase() === lowerText || options[i].label.toLowerCase().includes(lowerText)) {
      return options[i].value
    }
  }
  if (lowerText.includes("silent") || lowerText.includes("quiet")) {
    return "Silent Zone"
  }
  return ""
}

// some filters group several types of the database
const matchesType = (resource, type) => {
  if (type === "") {
    return true
  }
  const resourceType = resource.type.toLowerCase()
  if (resourceType === type.toLowerCase()) {
    return true
  }
  if (type === "conference room") {
    return resourceType.includes("discussion") || resourceType.includes("community") || resourceType.includes("conference")
  }
  if (type === "seminar hall") {
    return resourceType.includes("seminar") || resourceType.includes("projector")
  }
  if (type === "discussion_room") {
    return resourceType.includes("discussion") || resourceType.includes("research")
  }
  return false
}

// the minutes must be 00 or 30
const isHalfHour = (time) => time.endsWith(":00") || time.endsWith(":30")

const BookingPage = () => {
  const { showToast } = useContext(ToastContext)
  const [searchParams] = useSearchParams()

  const [resources, setResources] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [tries, setTries] = useState(0)
  const [priority, setPriority] = useState(null)

  const [type, setType] = useState(findOption(typeOptions, searchParams.get("type") || searchParams.get("resourceType")))
  const [zone, setZone] = useState(findOption(zoneOptions, searchParams.get("zone")))

  // the page starts with today and the morning, so the seat map is there at once
  const [chosenId, setChosenId] = useState("")
  const [date, setDate] = useState(getToday())
  const [startTime, setStartTime] = useState("09:00")
  const [endTime, setEndTime] = useState("12:00")
  const [purpose, setPurpose] = useState("general_study")
  const [eventDate, setEventDate] = useState("")
  const [memberEmails, setMemberEmails] = useState("")
  const [chosenSeats, setChosenSeats] = useState([])
  const [errors, setErrors] = useState({})
  const [sending, setSending] = useState(false)
  const [refresh, setRefresh] = useState(0)

  // each answer from the server is saved with the question it belongs to, so an old slow answer is never shown
  const [availability, setAvailability] = useState({ key: "", data: {} })
  const [seatMapAnswer, setSeatMapAnswer] = useState({ key: "", data: null })
  const [suggestionsAnswer, setSuggestionsAnswer] = useState({ key: "", list: null })

  // the group is the person who books plus the emails in the members box
  const emailList = memberEmails
    .split(",")
    .map((email) => email.trim())
    .filter((email) => email !== "")
  const groupSize = 1 + emailList.length

  const visibleResources = resources.filter((resource) => {
    return resource.active !== false && matchesType(resource, type) && (zone === "" || resource.zone === zone)
  })
  // the chosen space, or the first one of the list
  const selected = visibleResources.find((resource) => resource.id === chosenId) || visibleResources[0] || null
  const selectedId = selected ? selected.id : ""

  const timeIsValid = date !== "" && startTime !== "" && endTime !== "" && startTime < endTime
  const timeKey = date + "|" + startTime + "|" + endTime + "|" + refresh

  useEffect(() => {
    const getResources = async () => {
      try {
        const response = await api.get("/resources")
        setResources(response.data.data)
      } catch (error) {
        setError(getErrorMessage(error))
      } finally {
        setLoading(false)
      }
    }
    getResources()
  }, [tries])

  // the priority score of the user is shown next to the confirm button
  useEffect(() => {
    const getPriority = async () => {
      try {
        const response = await api.get("/auth/me")
        const numbers = response.data.data.priority
        setPriority(numbers.roleScore + numbers.reliabilityScore)
      } catch {
        setPriority(null)
      }
    }
    getPriority()
  }, [])

  const handleRetry = () => {
    setLoading(true)
    setError("")
    setTries(tries + 1)
  }

  // free seats of every space at the chosen time, all asked at the same time
  useEffect(() => {
    if (!timeIsValid) {
      return
    }
    let current = true
    const getAvailability = async () => {
      const data = {}
      await Promise.all(
        resources.map(async (resource) => {
          try {
            const response = await api.get("/resources/" + resource.id + "/availability", {
              params: { date, startTime, endTime },
            })
            data[resource.id] = response.data.data.available
          } catch {
            data[resource.id] = null
          }
        })
      )
      if (current) {
        setAvailability({ key: timeKey, data })
      }
    }
    getAvailability()
    return () => {
      current = false
    }
  }, [resources, date, startTime, endTime, timeIsValid, timeKey])

  // the seat map of the chosen room at the chosen time
  useEffect(() => {
    if (selectedId === "" || !timeIsValid) {
      return
    }
    let current = true
    const getSeatMap = async () => {
      let data = null
      try {
        const response = await api.get("/resources/" + selectedId + "/seats", { params: { date, startTime, endTime } })
        data = response.data.data
      } catch {
        // a room without a seat map answers 400
        data = null
      }
      if (!current) {
        return
      }
      setSeatMapAnswer({ key: selectedId + timeKey, data })
      if (data) {
        // a seat that was chosen but is taken at this time cannot stay chosen
        setChosenSeats((old) =>
          old.filter((label) => {
            const seat = data.seats.find((item) => item.label === label)
            return seat && !seat.taken
          })
        )
      }
    }
    getSeatMap()
    return () => {
      current = false
    }
  }, [selectedId, date, startTime, endTime, timeIsValid, timeKey])

  // when the chosen space has fewer free seats than the group, ask the server for other spaces
  useEffect(() => {
    if (selectedId === "" || !timeIsValid) {
      return
    }
    let current = true
    const getSuggestions = async () => {
      let list = null
      try {
        const availabilityResponse = await api.get("/resources/" + selectedId + "/availability", {
          params: { date, startTime, endTime },
        })
        if (availabilityResponse.data.data.available < groupSize) {
          const response = await api.get("/recommendations", {
            params: { date, startTime, endTime, groupSize, type: selected.type, zone: selected.zone || "" },
          })
          list = response.data.data.slice(0, 5)
        }
      } catch {
        // the box simply stays hidden
        list = null
      }
      if (current) {
        setSuggestionsAnswer({ key: selectedId + timeKey + groupSize, list })
      }
    }
    getSuggestions()
    return () => {
      current = false
    }
  }, [selectedId, selected, date, startTime, endTime, timeIsValid, timeKey, groupSize])

  const seatMapIsHere = selectedId !== "" && timeIsValid && seatMapAnswer.key === selectedId + timeKey
  const seatMap = seatMapIsHere ? seatMapAnswer.data : null
  const suggestions =
    selectedId !== "" && timeIsValid && suggestionsAnswer.key === selectedId + timeKey + groupSize ? suggestionsAnswer.list : null

  // a short text under a picture of the wing switcher
  const getStatus = (resource) => {
    if (!timeIsValid) {
      return resource.capacity + " seats"
    }
    if (availability.key !== timeKey) {
      return "checking..."
    }
    const free = availability.data[resource.id]
    if (free === null || free === undefined) {
      return "not known"
    }
    return free === 0 ? "full" : free + " free"
  }

  const handleSelect = (resource) => {
    setChosenId(resource.id)
    setChosenSeats([])
  }

  // another filter can change the chosen space, so the chosen seats are cleared
  const handleTypeChange = (e) => {
    setType(e.target.value)
    setChosenSeats([])
  }

  const handleZoneChange = (e) => {
    setZone(e.target.value)
    setChosenSeats([])
  }

  const handleToggleSeat = (label) => {
    if (chosenSeats.includes(label)) {
      setChosenSeats(chosenSeats.filter((item) => item !== label))
    } else if (chosenSeats.length < groupSize) {
      setChosenSeats([...chosenSeats, label])
    } else {
      showToast("Your group has " + groupSize + " seat(s). Click a chosen seat to change it.", "info")
    }
  }

  // the group got smaller: keep only as many chosen seats as there are people
  const handleMemberEmailsChange = (e) => {
    setMemberEmails(e.target.value)
    const newCount = 1 + e.target.value.split(",").filter((email) => email.trim() !== "").length
    setChosenSeats(chosenSeats.slice(0, newCount))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const newErrors = {}
    if (selected === null) {
      showToast("Select a space first", "error")
    }
    if (date === "" || date < getToday()) {
      showToast("Pick a day that is not in the past", "error")
      newErrors.date = true
    }
    if (startTime === "") {
      newErrors.startTime = "Pick a start time"
    } else if (!isHalfHour(startTime)) {
      newErrors.startTime = "Use the hour or the half hour"
    }
    if (endTime === "") {
      newErrors.endTime = "Pick an end time"
    } else if (!isHalfHour(endTime)) {
      newErrors.endTime = "Use the hour or the half hour"
    } else if (startTime !== "" && endTime <= startTime) {
      newErrors.endTime = "End must be after the start"
    }
    if (purpose !== "general_study" && eventDate === "") {
      newErrors.eventDate = "Pick the day of the exam or interview"
    }
    // the seats are optional. If some are chosen, there must be one for every person of the group
    if (chosenSeats.length > 0 && chosenSeats.length !== groupSize) {
      newErrors.seats = "Choose exactly " + groupSize + " seat(s), or clear your choice"
    }
    setErrors(newErrors)
    if (selected === null || Object.keys(newErrors).length > 0) {
      return
    }

    setSending(true)
    try {
      // the server checks everything. It saves the request as pending, or allocates it at once
      const response = await api.post("/reservations", {
        resourceId: selected.id,
        date,
        startTime,
        endTime,
        purpose,
        eventDate: purpose === "general_study" ? undefined : eventDate,
        memberEmails: emailList,
        preferredSeats: chosenSeats.length > 0 ? chosenSeats : undefined,
      })
      const status = response.data.data.status
      if (status === "unallocated") {
        showToast("No room for the group. See My bookings.", "info")
      } else if (status === "confirmed") {
        showToast("Booking confirmed", "success")
      } else {
        showToast("Request sent", "success")
      }

      // the seat map is loaded again, so the new booking shows up
      setPurpose("general_study")
      setEventDate("")
      setMemberEmails("")
      setChosenSeats([])
      setRefresh(refresh + 1)
    } catch (error) {
      // for example "No seats left for that time"
      showToast(getErrorMessage(error), "error")
    } finally {
      setSending(false)
    }
  }

  // the date and the seats at the bottom of the confirm button
  let summary = date
  if (chosenSeats.length > 0) {
    summary = date + " / " + chosenSeats.join(", ")
  }

  let steps = 2
  if (chosenSeats.length > 0) {
    steps = 3
  }

  let seatArea = <p className="my-auto py-10 text-center text-sm text-muted">Pick a start time before the end time to see the seats.</p>
  if (selected !== null && timeIsValid && !seatMapIsHere) {
    seatArea = (
      <div className="my-auto flex justify-center py-16">
        <Spinner />
      </div>
    )
  } else if (seatMap !== null) {
    seatArea = (
      <SeatPicker seatMap={seatMap} chosenSeats={chosenSeats} groupSize={groupSize} onToggle={handleToggleSeat} onClear={() => setChosenSeats([])} />
    )
  } else if (selected !== null && seatMapIsHere) {
    seatArea = (
      <p className="my-auto py-10 text-center text-sm text-muted">
        This space has no seat map. The library gives you seats when the request is allocated.
      </p>
    )
  }

  const freeSeats = seatMap ? seatMap.seats.filter((seat) => !seat.taken).length : null

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <PageState loading={loading} error={error} empty={visibleResources.length === 0 && resources.length === 0} emptyMessage="There are no spaces to book yet." onRetry={handleRetry}>
        <div className="rounded-4xl bg-linear-to-br from-mint via-paper to-blush p-2 sm:p-3">
          <div className="grid overflow-hidden rounded-3xl bg-white shadow-lg lg:grid-cols-[1fr_23rem]">
            <section className="flex flex-col p-5 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h1 className="text-2xl font-bold sm:text-3xl">
                    {startTime}, {selected ? selected.label : "Choose a space"}
                  </h1>
                  <p className="text-sm text-muted">reserve seats and study spaces online</p>
                </div>
                <BookingSteps active={steps} />
              </div>

              <p className="mt-6 font-semibold">
                {new Date(date + "T00:00:00").toLocaleDateString("en-US", { weekday: "long", month: "short", day: "2-digit" })}
              </p>
              <p className="font-mono text-[11px] text-muted">selected date</p>
              <div className="mt-3">
                <DateStrip date={date} onPick={setDate} />
              </div>

              <div className="mt-5 flex flex-wrap items-end justify-between gap-3">
                <div className="w-full sm:w-auto sm:min-w-[22rem]">
                  <ResourceFilters type={type} zone={zone} onTypeChange={handleTypeChange} onZoneChange={handleZoneChange} />
                </div>
                {freeSeats !== null && <p className="font-mono text-xs text-muted">{freeSeats} seats available in this wing</p>}
              </div>

              <div className="mt-5 flex flex-1 flex-col">{seatArea}</div>

              {suggestions !== null && (
                <div className="mt-6">
                  <Suggestions list={suggestions} onUse={(id) => handleSelect(resources.find((item) => item.id === id))} />
                </div>
              )}
            </section>

            <aside className="border-t border-line bg-cream lg:border-l lg:border-t-0">
              {selected !== null ? (
                <RoomInfo resource={selected} priority={priority} />
              ) : (
                <p className="p-5 text-sm text-muted">No space matches these filters.</p>
              )}
              <div className="space-y-6 p-5">
                <WingSwitcher resources={visibleResources} selectedId={selectedId} getStatus={getStatus} onSelect={handleSelect} />
                <BookingForm
                  startTime={startTime}
                  endTime={endTime}
                  purpose={purpose}
                  eventDate={eventDate}
                  memberEmails={memberEmails}
                  errors={errors}
                  loading={sending}
                  priority={priority}
                  summary={summary}
                  onStartTimeChange={(e) => setStartTime(e.target.value)}
                  onEndTimeChange={(e) => setEndTime(e.target.value)}
                  onPurposeChange={(e) => setPurpose(e.target.value)}
                  onEventDateChange={(e) => setEventDate(e.target.value)}
                  onMemberEmailsChange={handleMemberEmailsChange}
                  onSubmit={handleSubmit}
                />
              </div>
            </aside>
          </div>
        </div>
      </PageState>
    </div>
  )
}

export default BookingPage
