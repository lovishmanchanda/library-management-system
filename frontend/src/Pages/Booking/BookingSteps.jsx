// the small pill at the top: 01 Wing, 02 Seats, 03 Confirm. The active step is filled
const BookingSteps = ({ active }) => {
  const steps = ["01 Wing", "02 Seats", "03 Confirm"]

  return (
    <div className="flex items-center gap-1 rounded-full border border-line bg-cream p-1 font-mono text-[11px]">
      {steps.map((step, index) => (
        <span
          key={step}
          className={"rounded-full px-3 py-1 " + (index + 1 === active ? "bg-brand text-white" : "text-muted")}
        >
          {step}
        </span>
      ))}
    </div>
  )
}

export default BookingSteps
