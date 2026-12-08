import Card from "../../Components/Card"
import Badge from "../../Components/Badge"
import Button from "../../Components/Button"
import Icon from "../../Components/Icon"

// one message of a student to the library desk
const MessageCard = ({ message, busy, onResolve, onDelete }) => {
  const unread = message.status === "unread"
  const initial = message.name ? message.name.charAt(0).toUpperCase() : "S"

  return (
    <Card className={unread ? "border-brand" : ""}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand font-bold text-white">
            {initial}
          </span>
          <div>
            <p className="font-semibold">
              {message.name} <span className="text-xs font-normal text-muted">({message.role || "student"})</span>
            </p>
            <p className="text-xs text-muted">
              ID {message.studentId || "N/A"} · {message.department || "General"} ({message.semester || "Sem 1"})
            </p>
            <p className="flex items-center gap-1.5 text-xs text-muted">
              <Icon name="mail" size={14} />
              {message.email}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge tone="peach">{message.subject || "General inquiry"}</Badge>
          <Badge tone={unread ? "danger" : "brand"}>{unread ? "Unread" : "Resolved"}</Badge>
        </div>
      </div>

      <p className="mt-4 rounded-xl bg-cream px-4 py-3 text-sm">{message.message}</p>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs text-muted">{message.timestamp || "Recently"}</span>
        <div className="flex gap-2">
          {unread && (
            <Button loading={busy} onClick={() => onResolve(message.id)} className="px-3! py-1! text-xs!">
              Mark resolved
            </Button>
          )}
          <Button variant="outline" loading={busy} onClick={() => onDelete(message.id)} className="px-3! py-1! text-xs!">
            Delete
          </Button>
        </div>
      </div>
    </Card>
  )
}

export default MessageCard
