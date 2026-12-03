import Spinner from "./Spinner"

const variants = {
  primary: "bg-brand text-white hover:bg-brand-dark",
  outline: "border border-brand text-brand hover:bg-blush",
  soft: "bg-blush text-ink hover:bg-peach",
  danger: "bg-danger text-white hover:opacity-90",
}

// loading = true shows a small spinner and blocks a second click while the request runs
const Button = ({ children, type = "button", variant = "primary", loading = false, disabled = false, onClick, className = "" }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={
        "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-60 " +
        variants[variant] +
        " " +
        className
      }
    >
      {loading && <Spinner small />}
      {children}
    </button>
  )
}

export default Button
