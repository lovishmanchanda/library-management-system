import { Link } from "react-router-dom"
import Sketch from "../../Components/Sketch"

// one room of the slider. The active card is a little bigger than the others
const RoomCard = ({ room, active }) => {
  return (
    <div
      className={
        "w-[80%] shrink-0 snap-center overflow-hidden rounded-3xl border border-line bg-white shadow-sm transition duration-500 ease-out motion-reduce:transition-none sm:w-88 " +
        (active ? "scale-100 opacity-100" : "scale-95 opacity-80")
      }
    >
      <div className={"flex h-44 items-center justify-center " + room.tint}>
        <Sketch name={room.drawing} className="h-32 text-ink" />
      </div>
      <div className="p-5">
        <span className="text-xs font-semibold uppercase tracking-widest text-brand">{room.tag}</span>
        <h3 className="mt-1 text-xl font-bold">{room.title}</h3>
        <p className="mt-2 text-sm text-muted">{room.text}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          {room.amenities.map((amenity) => (
            <span key={amenity} className="rounded-full bg-cream px-3 py-1 text-xs font-medium text-muted">
              {amenity}
            </span>
          ))}
        </div>
        <Link
          to={room.link}
          className="mt-5 inline-block rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark"
        >
          {room.button} →
        </Link>
      </div>
    </div>
  )
}

export default RoomCard
