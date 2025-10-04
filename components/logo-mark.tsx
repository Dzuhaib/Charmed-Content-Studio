export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <div
      className={`relative inline-flex items-center justify-center rounded-full shadow-[0_8px_24px_rgba(0,0,0,0.35)] ring-1 ring-[color:var(--border)] ${className}`}
      aria-label="Charmed Content Studio logo"
      style={{
        background: "linear-gradient(135deg, var(--gold-1), var(--gold-2) 60%, var(--gold-3))",
        boxShadow: "inset 0 2px 6px rgba(0,0,0,0.25), 0 10px 24px rgba(0,0,0,0.35)",
      }}
    >
      <span
        className="font-serif text-[28px] md:text-[32px] leading-none"
        style={{
          color: "var(--primary-foreground)",
          textShadow: "0 1px 0 rgba(255,255,255,0.15), 0 2px 2px rgba(0,0,0,0.35)",
        }}
      >
        C
      </span>
      <span className="sr-only">C</span>
    </div>
  )
}

export default LogoMark
