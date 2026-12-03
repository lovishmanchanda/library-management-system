const tones = {
  brand: "bg-brand/10 text-brand",
  peach: "bg-blush text-ink",
  danger: "bg-danger/10 text-danger",
  muted: "bg-cream text-muted",
}

const Badge = ({ children, tone = "muted" }) => {
  return (
    <span className={"inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold " + tones[tone]}>{children}</span>
  )
}

export default Badge
