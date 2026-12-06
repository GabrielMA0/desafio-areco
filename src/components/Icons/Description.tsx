export function DescriptionIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={`system-icon ${className || 'text-2xl'}`} fill="none" height="1em" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg">
      <path d="M6 3h8l5 5v13H6z" />
      <path d="M14 3v6h5M9 13h7m-7 4h7" />
    </svg>
  )
}
