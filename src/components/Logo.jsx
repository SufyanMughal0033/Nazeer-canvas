export default function Logo() {
  return (
    <a href="#home" className="flex items-center gap-3" aria-label="Nazeer Canvas & Rubber Parts, home">
      <svg width="34" height="34" viewBox="0 0 64 64" aria-hidden="true">
        <circle cx="32" cy="32" r="22" fill="none" stroke="#F5C400" strokeWidth="9" />
        <circle cx="32" cy="32" r="7" fill="#F5C400" />
      </svg>
      <span className="font-display font-bold uppercase leading-none tracking-wide text-xl">
        Nazeer Canvas <span className="text-signal">&amp;</span> Rubber Parts
      </span>
    </a>
  )
}
