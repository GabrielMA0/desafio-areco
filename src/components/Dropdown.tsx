import type { SelectHTMLAttributes } from 'react'

type DropdownProps = Omit<SelectHTMLAttributes<HTMLSelectElement>, 'children'> & {
  label: string
  options: readonly string[]
  density?: 'default' | 'compact'
}

export function Dropdown({
  label,
  options,
  density = 'default',
  className = '',
  ...selectProps
}: DropdownProps) {
  const labelSize = density === 'compact' ? 'text-[11px]' : 'text-xs'
  const selectSize = density === 'compact' ? 'px-2.5 text-xs' : 'px-3 text-sm'

  return (
    <label className={`flex w-full flex-col gap-1 font-bold text-slate-600 ${labelSize}`}>
      {label}
      <select
        className={`w-full rounded border border-slate-300 bg-white py-2 font-normal text-slate-800 focus:border-blue-700 focus:outline-none focus:ring-1 focus:ring-blue-700 ${selectSize} ${className}`}
        {...selectProps}
      >
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </label>
  )
}
