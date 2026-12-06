export function InventoryIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={`system-icon ${className || 'text-2xl'}`} fill="none" height="1em" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 7 12 3l8 4v13H4V7Z" />
      <path d="M4 7h16M9 12h6m-3-9v4" />
    </svg>
  )
}
