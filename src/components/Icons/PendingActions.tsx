export function PendingActionsIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={`system-icon ${className || 'text-2xl'}`} fill="none" height="1em" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg">
      <path d="M6 4h9l3 3v4M6 4v16h7" />
      <path d="M15 4v4h4" />
      <circle cx="18" cy="17" r="4" />
      <path d="M18 15v2l1.5 1" />
    </svg>
  )
}
