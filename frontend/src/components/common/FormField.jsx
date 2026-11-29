function FormField({
  label,
  name,
  value,
  onChange,
  type = 'text',
  options,
  placeholder,
  icon: Icon,
  required = true,
  min,
  max,
  step
}) {

  const fieldClassName = `
    w-full min-w-0
    rounded-lg
    border border-[#D8D3E3]
    bg-white
    px-2.5 py-2
    text-base sm:text-sm
    text-ink-primary
    outline-none
    transition-all duration-200
    focus:border-brand-secondary
    focus:ring-2
    focus:ring-emerald-100
    placeholder:text-gray-400
    disabled:bg-gray-50
  `

  return (
    <div className="min-w-0">

      <label
        htmlFor={name}
        className="flex items-center gap-1.5
                   mb-1.5
                   text-xs font-medium
                   text-ink-secondary"
      >

        {Icon && (

          <Icon
            size={14}
            className="text-brand-secondary shrink-0"
          />

        )}

        {label}

        {required && (

          <span className="text-red-500">
            *
          </span>

        )}

      </label>

      {options ? (

        <select
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          className={fieldClassName}
        >

          <option value="" disabled>

            {placeholder || 'Select'}

          </option>

          {options.map(option => (

            <option
              key={option.value}
              value={option.value}
            >

              {option.label}

            </option>

          ))}

        </select>

      ) : (

        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          min={min}
          max={max}
          step={step}
          className={fieldClassName}
        />

      )}

    </div>
  )
}

export default FormField
