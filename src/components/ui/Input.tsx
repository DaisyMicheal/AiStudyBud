import type { InputHTMLAttributes, ReactNode } from 'react'

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string
  error?: string
  containerClassName?: string
  inputClassName?: string
  endAdornment?: ReactNode
}

export default function Input({
  label,
  error,
  containerClassName = '',
  inputClassName = '',
  endAdornment,
  className = '',
  id,
  ...props
}: InputProps) {
  return (
    <div className={`w-full ${containerClassName}`}>
      {label && (
        <label htmlFor={id} className='mb-1.5 block text-sm text-[#52525b]'>
          {label}
        </label>
      )}
      <div className='relative'>
        <input
          id={id}
          {...props}
          className={`w-full rounded-md border bg-white px-3 py-2.5 text-sm text-[#111111] outline-none transition placeholder:text-[#a1a1aa] focus:border-[#7c3aed] focus:ring-2 focus:ring-[#ddd6fe] ${
            error ? 'border-red-500' : 'border-[#d4d4d8]'
          } ${endAdornment ? 'pr-11' : ''} ${className} ${inputClassName}`}
        />
        {endAdornment && (
          <div className='pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-[#71717a] [&>*]:pointer-events-auto'>
            {endAdornment}
          </div>
        )}
      </div>
      {error && <p className='mt-1 text-xs text-red-500'>{error}</p>}
    </div>
  )
}
