// label + select + error text, options is a list of {value, label}
const SelectField = ({ label, name, value, onChange, options, placeholder, error }) => {
  return (
    <div>
      <label htmlFor={name} className="mb-1 block text-xs font-semibold uppercase tracking-wide text-muted">
        {label}
      </label>
      <select
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        className={
          "w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-ink focus:border-brand focus:outline-none " +
          (error ? "border-danger" : "border-line")
        }
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && <p className="mt-1 text-xs text-danger">{error}</p>}
    </div>
  )
}

export default SelectField
