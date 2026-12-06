export function SyncIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={`system-icon ${className || 'text-2xl'}`} fill="none" height="1em" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg">
      <path d="M20 7h-5l2-2a7 7 0 0 0-11 2M4 17h5l-2 2a7 7 0 0 0 11-2" />
      <path d="M20 7v5M4 17v-5" />
    </svg>
  )
}
