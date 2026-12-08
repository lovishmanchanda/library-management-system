import Card from "../../Components/Card"
import Icon from "../../Components/Icon"

// one number of the dashboard, with a small icon
const StatCard = ({ value, label, icon, highlight = false }) => {
  return (
    <Card className={"flex items-center gap-4 " + (highlight ? "border-brand bg-blush/50" : "")}>
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blush text-brand">
        <Icon name={icon} size={24} />
      </span>
      <div>
        <p className="text-3xl font-extrabold text-brand">{value}</p>
        <p className="text-xs font-semibold uppercase tracking-wide text-muted">{label}</p>
      </div>
    </Card>
  )
}

export default StatCard
