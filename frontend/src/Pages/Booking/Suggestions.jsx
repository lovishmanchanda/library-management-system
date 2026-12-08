import Card from "../../Components/Card"
import Button from "../../Components/Button"

// other spaces with enough free seats. Only shown when the chosen space is too full for the group
const Suggestions = ({ list, onUse }) => {
  return (
    <Card>
      <h3 className="font-bold">Suggestions</h3>
      {list.length === 0 ? (
        <p className="mt-2 text-sm text-muted">
          This space is too full for your group, and no other space has enough free seats at that time. You can still
          send the request. If it cannot be seated you can join the waitlist.
        </p>
      ) : (
        <p className="mt-2 text-sm text-muted">
          This space does not have enough free seats for your group at that time. These do:
        </p>
      )}
      {list.map((item) => (
        <div key={item.id} className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3 text-sm">
          <span>
            {item.label} ({item.zone}, {item.freeSeats} {item.freeSeats === 1 ? "seat" : "seats"} free)
          </span>
          <Button variant="outline" onClick={() => onUse(item.id)} className="px-4! py-1.5!">
            Use this space
          </Button>
        </div>
      ))}
    </Card>
  )
}

export default Suggestions
