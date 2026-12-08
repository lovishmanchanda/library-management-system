import { getRoomIcon } from "../../constants/roomIcons"
import Icon from "../../Components/Icon"

// the facts of the chosen room (top of the right side). A big icon takes the place of a picture
const RoomInfo = ({ resource, priority }) => {
  return (
    <div>
      <div className="relative flex h-28 items-center justify-center overflow-hidden bg-brand text-cream">
        <span className="absolute -right-8 -top-10 h-32 w-32 rounded-full bg-brand-light/50"></span>
        <span className="absolute -bottom-12 -left-8 h-32 w-32 rounded-full bg-brand-dark/60"></span>
        <Icon name={getRoomIcon(resource)} size={52} className="relative" />
      </div>
      <div className="px-5 pt-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold">{resource.label}</h2>
            <p className="text-sm font-semibold text-muted">
              {resource.type.replace("_", " ")} · {resource.zone}
            </p>
            <span className="mt-2 inline-block rounded-full border border-line bg-white px-3 py-0.5 font-mono text-[11px]">
              {resource.capacity} {resource.capacity === 1 ? "seat" : "seats"}
            </span>
          </div>
          {priority !== null && (
            <span
              title="Your priority score"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-peach text-sm font-bold"
            >
              {Math.round(priority)}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

export default RoomInfo
