export default function Input({
  id,
  label,
  required = false,
  as = 'input',
  error,
  className = '',
  labelClassName = 'text-[14px]',
  inputClassName = '',
  ...props
}) {
  const Field = as
  const fieldClass = `input-field w-full bg-white ${as === 'textarea' ? 'p-4' : ''} ${inputClassName}`

  return (
    <div className={`font-body ${className}`}>
      {label && (
        <label htmlFor={id} className={`mb-2.5 block font-bold text-dark ${labelClassName}`}>
          {label}
          {required && <span aria-hidden="true" className="ml-1 text-primary">*</span>}
        </label>
      )}
      <Field id={id} required={required} className={fieldClass} {...props}/>
      {error && <p role="alert" className="mt-1.5 text-[12px] text-error-dark">{error}</p>}
    </div>
  )
}
