// label + input + error text under it
const InputField = ({ label, name, type = "text", value, onChange, placeholder, error, required = false }) => {
  return (
    <div>
      <label htmlFor={name} className="mb-1 block text-xs font-semibold uppercase tracking-wide text-muted">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className={
          "w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:outline-none " +
          (error ? "border-danger" : "border-line")
        }
      />
      {error && <p className="mt-1 text-xs text-danger">{error}</p>}
    </div>
  )
}

export default InputField
