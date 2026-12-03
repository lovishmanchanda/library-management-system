import { useState } from "react"

// a password field with a Show / Hide button
const PasswordInput = ({ label, name, value, onChange, placeholder, error }) => {
  const [show, setShow] = useState(false)

  return (
    <div>
      <label htmlFor={name} className="mb-1 block text-xs font-semibold uppercase tracking-wide text-muted">
        {label}
      </label>
      <div className="relative">
        <input
          id={name}
          name={name}
          type={show ? "text" : "password"}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={
            "w-full rounded-xl border bg-white py-2.5 pl-3.5 pr-16 text-sm text-ink focus:border-brand focus:outline-none " +
            (error ? "border-danger" : "border-line")
          }
        />
        <button
          type="button"
          onClick={() => setShow(!show)}
          aria-label={show ? "Hide password" : "Show password"}
          className="absolute inset-y-0 right-3 text-xs font-semibold text-brand"
        >
          {show ? "Hide" : "Show"}
        </button>
      </div>
      {error && <p className="mt-1 text-xs text-danger">{error}</p>}
    </div>
  )
}

export default PasswordInput
