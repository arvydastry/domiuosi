export default function Logo({ className = '' }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <div className="relative w-8 h-8 rounded-lg bg-ink-900 grid place-items-center shadow-sm">
        <span className="text-white text-[15px] font-bold tracking-tighter leading-none">d</span>
        <span className="absolute -right-0.5 -bottom-0.5 w-2 h-2 rounded-full bg-brand-500 ring-2 ring-white" />
      </div>
      <div className="flex items-baseline">
        <span className="text-[18px] font-semibold tracking-tighter text-ink-900">domiuosi</span>
        <span className="text-[18px] font-light text-ink-400 tracking-tighter">.lt</span>
      </div>
    </div>
  )
}
