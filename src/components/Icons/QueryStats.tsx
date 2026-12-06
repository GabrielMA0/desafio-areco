export function QueryStatsIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={`system-icon ${className || 'text-2xl'}`} fill="none" height="1em" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 19V5m0 14h16" />
      <path d="M7 15l3-3 3 2 5-6" />
      <circle cx="17" cy="7" r="3" />
      <path d="m19.2 9.2 2 2" />
    </svg>
  )
}
