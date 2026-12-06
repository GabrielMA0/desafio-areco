export function AutoAwesomeIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={`system-icon ${className || 'text-2xl'}`} fill="none" height="1em" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg">
      <path d="m12 3 1.4 5.6L19 10l-5.6 1.4L12 17l-1.4-5.6L5 10l5.6-1.4L12 3Z" />
      <path d="m19 15 .7 2.3L22 18l-2.3.7L19 21l-.7-2.3L16 18l2.3-.7L19 15ZM5 16l.5 1.5L7 18l-1.5.5L5 20l-.5-1.5L3 18l1.5-.5L5 16Z" />
    </svg>
  )
}
