export function VerifiedIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={`system-icon ${className || 'text-2xl'}`} fill="none" height="1em" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg">
      <path d="m12 3 2.4 1.4 2.8-.2 1.2 2.5 2.3 1.6-.7 2.7.7 2.7-2.3 1.6-1.2 2.5-2.8-.2L12 20l-2.4-1.4-2.8.2-1.2-2.5-2.3-1.6.7-2.7-.7-2.7 2.3-1.6 1.2-2.5 2.8.2L12 3Z" />
      <path d="m8 12 2.5 2.5 5.5-5.5" />
    </svg>
  )
}
