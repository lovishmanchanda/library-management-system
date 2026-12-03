// one line of a details card: a small label on the left, the value on the right
const InfoRow = ({ label, value }) => {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-line py-3 last:border-b-0">
      <span className="text-sm text-muted">{label}</span>
      <strong className="break-all text-right text-sm">{value}</strong>
    </div>
  )
}

export default InfoRow
