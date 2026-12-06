export function SaveIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={`system-icon ${className || 'text-2xl'}`} fill="none" height="1em" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 3h13l4 4v14H3V3h1Z" />
      <path d="M7 3v6h10V4M7 21v-8h10v8" />
    </svg>
  )
}
