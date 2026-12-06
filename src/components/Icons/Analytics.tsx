export function AnalyticsIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={`system-icon ${className || 'text-2xl'}`} fill="none" height="1em" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 19V5m0 14h17" />
      <path d="M7 15l4-4 3 2 6-7" />
      <path d="M16 6h4v4" />
    </svg>
  )
}
