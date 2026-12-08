const typeStyles = {
  success: "border-brand",
  error: "border-danger",
  info: "border-peach",
}

// bottom of the screen on a phone, top right corner on a bigger screen
const Toast = ({ toasts, onClose }) => {
  return (
    <div
      aria-live="polite"
      className="fixed inset-x-4 bottom-4 z-50 flex flex-col gap-2 sm:inset-x-auto sm:right-4 sm:top-4 sm:bottom-auto sm:w-80"
    >
      {toasts.map((toast) => (
        <button
          key={toast.id}
          type="button"
          onClick={() => onClose(toast.id)}
          className={
            "animate-toast rounded-xl border border-l-4 bg-white px-4 py-3 text-left text-sm font-medium text-ink shadow-lg motion-reduce:animate-none " +
            typeStyles[toast.type]
          }
        >
          {toast.message}
        </button>
      ))}
    </div>
  )
}

export default Toast
