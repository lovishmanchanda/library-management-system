import { useRef, useState } from "react"
import { homeRooms } from "../../constants/homeRooms"
import Reveal from "../../Components/Reveal"
import ChairScene from "../../Components/ChairScene"
import RoomCard from "./RoomCard"

const categories = [
  { value: "all", label: "All wings" },
  { value: "quiet", label: "Quiet pods" },
  { value: "group", label: "Group & media" },
]

// the room cards slide sideways (scroll-snap). The chair scene below stays where it is
const RoomsSection = () => {
  const trackRef = useRef(null)
  const [category, setCategory] = useState("all")
  const [activeIndex, setActiveIndex] = useState(0)

  const rooms = homeRooms.filter((room) => category === "all" || room.category === category)

  const handleCategory = (value) => {
    setCategory(value)
    setActiveIndex(0)
  }

  // the active card is the one nearest to the middle of the track
  const handleScroll = () => {
    const track = trackRef.current
    const middle = track.scrollLeft + track.clientWidth / 2
    let nearest = 0
    let smallest = Infinity
    for (let i = 0; i < track.children.length; i++) {
      const card = track.children[i]
      const distance = Math.abs(middle - (card.offsetLeft + card.offsetWidth / 2))
      if (distance < smallest) {
        smallest = distance
        nearest = i
      }
    }
    setActiveIndex(nearest)
  }

  const scrollToCard = (index) => {
    const track = trackRef.current
    if (index < 0 || index >= track.children.length) {
      return
    }
    const card = track.children[index]
    track.scrollTo({ left: card.offsetLeft - (track.clientWidth - card.offsetWidth) / 2, behavior: "smooth" })
  }

  const handleKeyDown = (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault()
      scrollToCard(activeIndex + 1)
    }
    if (e.key === "ArrowLeft") {
      e.preventDefault()
      scrollToCard(activeIndex - 1)
    }
  }

  return (
    <section id="rooms" className="mt-20 overflow-hidden bg-cream py-16">
      <div className="mx-auto max-w-6xl px-4">
        <Reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-brand">Study wings</p>
            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">Choose your study space</h2>
            <p className="mt-3 max-w-lg text-muted">Four study wings with quiet rules, good light and room for your work.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((item) => (
              <button
                key={item.value}
                type="button"
                onClick={() => handleCategory(item.value)}
                aria-pressed={category === item.value}
                className={
                  "rounded-full px-4 py-1.5 text-sm font-medium transition " +
                  (category === item.value ? "bg-brand text-white" : "bg-white text-ink hover:bg-blush")
                }
              >
                {item.label}
              </button>
            ))}
          </div>
        </Reveal>
      </div>

      <div className="relative mt-10">
        <div
          key={category}
          ref={trackRef}
          tabIndex={0}
          role="region"
          aria-label="Study rooms"
          onScroll={handleScroll}
          onKeyDown={handleKeyDown}
          className="relative z-10 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-[10%] py-4 [scrollbar-width:none] sm:px-[calc(50%-11rem)] [&::-webkit-scrollbar]:hidden"
        >
          {rooms.map((room, index) => (
            <RoomCard key={room.id} room={room} active={index === activeIndex} />
          ))}
        </div>

        <div className="mt-4 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => scrollToCard(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="Previous room"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-lg hover:bg-blush disabled:opacity-40"
          >
            ←
          </button>
          <span className="text-sm text-muted">
            {activeIndex + 1} of {rooms.length}
          </span>
          <button
            type="button"
            onClick={() => scrollToCard(activeIndex + 1)}
            disabled={activeIndex === rooms.length - 1}
            aria-label="Next room"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-lg hover:bg-blush disabled:opacity-40"
          >
            →
          </button>
        </div>

        <Reveal from="none" className="mx-auto mt-6 h-72 max-w-xl px-4 sm:h-96">
          <ChairScene activeIndex={activeIndex} className="h-full w-full" />
        </Reveal>
      </div>
    </section>
  )
}

export default RoomsSection
