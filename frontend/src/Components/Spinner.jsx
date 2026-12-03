const Spinner = ({ small = false }) => {
  const size = small ? "h-4 w-4" : "h-8 w-8"

  return (
    <span
      role="status"
      aria-label="Loading"
      className={"inline-block animate-spin rounded-full border-2 border-brand border-t-transparent " + size}
    ></span>
  )
}

export default Spinner
