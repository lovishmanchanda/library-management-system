import { getRoomIcon } from "../../constants/roomIcons"
import Icon from "../../Components/Icon"

// a tile with an icon for every space. A click switches the chosen space. getStatus gives a short text like "12 free"
const WingSwitcher = ({ resources, selectedId, getStatus, onSelect }) => {
  return (
    <div>
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-bold">Switch wing</h3>
        <span className="font-mono text-[11px] text-muted">{resources.length} wings</span>
      </div>
      <div className="mt-3 grid max-h-56 grid-cols-3 gap-2 overflow-y-auto pr-1">
        {resources.map((resource) => (
          <button
            key={resource.id}
            type="button"
            onClick={() => onSelect(resource)}
            aria-pressed={selectedId === resource.id}
            className={
              "flex flex-col items-center rounded-xl border px-1.5 py-2.5 text-center transition " +
              (selectedId === resource.id ? "border-brand bg-white shadow-sm" : "border-line bg-white/50 hover:border-brand")
            }
          >
            <span
              className={
                "flex h-9 w-9 items-center justify-center rounded-full " +
                (selectedId === resource.id ? "bg-brand text-white" : "bg-blush text-brand")
              }
            >
              <Icon name={getRoomIcon(resource)} size={18} />
            </span>
            <span className="mt-1.5 w-full truncate text-[11px] font-semibold">{resource.label}</span>
            <span className="text-[10px] text-muted">{getStatus(resource)}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

export default WingSwitcher
