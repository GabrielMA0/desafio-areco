export function SettingsSuggestIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={`system-icon ${className || 'text-2xl'}`} fill="none" height="1em" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg">
      <path d="m10 3 .6 2.2 2 .8 2.1-.8 1.4 2.4-1.5 1.7.2 2.2 1.5 1.6-1.4 2.4-2.1-.7-2 .8L10 18H7l-.6-2.2-2-.8-2.1.7L1 13.3l1.5-1.6-.2-2.2L.8 7.8l1.4-2.4 2.1.8 2-.8L7 3h3Z" transform="translate(2 2) scale(.8)" />
      <circle cx="10" cy="10" r="2" />
      <path d="m19 14 .6 1.8 1.8.6-1.8.6L19 19l-.6-2-1.8-.6 1.8-.6.6-1.8Z" />
    </svg>
  )
}
