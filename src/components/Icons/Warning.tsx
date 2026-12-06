export function WarningIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={`system-icon ${className || 'text-2xl'}`} fill="none" height="1em" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 3 22 20H2L12 3Z" />
      <path d="M12 9v5m0 3h.01" />
    </svg>
  )
}
