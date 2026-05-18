import { motion } from 'framer-motion'
import { Check, ClipboardList, Building2, Send } from 'lucide-react'

const STEPS = [
  { label: 'Paslauga', icon: ClipboardList },
  { label: 'Poreikis', icon: Building2 },
  { label: 'Kontaktai', icon: Send }
]

export default function Stepper({ current, total = 3 }) {
  return (
    <div className="flex items-center gap-2 sm:gap-3">
      {STEPS.slice(0, total).map((s, i) => {
        const step = i + 1
        const isDone = step < current
        const isActive = step === current
        const Icon = s.icon
        return (
          <div key={step} className="flex items-center gap-2 sm:gap-3 flex-1">
            <div className="flex items-center gap-2 sm:gap-2.5 min-w-0">
              <motion.div
                animate={{
                  scale: isActive ? 1.05 : 1,
                  backgroundColor: isActive ? '#3b82f6' : isDone ? '#60a5fa' : '#ffffff',
                  borderColor: isActive ? '#3b82f6' : isDone ? '#60a5fa' : '#d4dae6',
                  color: isDone || isActive ? '#ffffff' : '#7e8ba5'
                }}
                transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-xl border grid place-items-center shrink-0"
                style={
                  isActive
                    ? {
                        boxShadow:
                          '0 1px 0 rgba(255,255,255,0.2) inset, 0 8px 22px -6px rgba(59,130,246,0.55), 0 0 0 4px rgba(59,130,246,0.1)'
                      }
                    : isDone
                    ? { boxShadow: '0 4px 12px -4px rgba(59,130,246,0.4)' }
                    : undefined
                }
              >
                {isDone ? (
                  <Check size={15} strokeWidth={2.6} />
                ) : (
                  <Icon size={15} strokeWidth={2} />
                )}
                {isActive && (
                  <motion.span
                    aria-hidden
                    initial={{ scale: 0.85, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="absolute -inset-1 rounded-2xl border border-ink-900/15"
                  />
                )}
              </motion.div>
              <div className="flex flex-col leading-tight min-w-0">
                <span className={`text-[10.5px] uppercase tracking-[0.12em] font-medium transition-colors ${
                  isActive ? 'text-brand-600' : isDone ? 'text-ink-500' : 'text-ink-300'
                }`}>
                  {isDone ? 'Atlikta' : `Žingsnis ${step}`}
                </span>
                <span
                  className={`text-[12.5px] sm:text-[13px] font-semibold tracking-tight truncate transition-colors ${
                    isActive ? 'text-ink-900' : isDone ? 'text-ink-700' : 'text-ink-400'
                  }`}
                >
                  {s.label}
                </span>
              </div>
            </div>
            {step < total && (
              <div className="flex-1 h-[3px] bg-ink-100 rounded-full relative overflow-hidden min-w-[16px]">
                <motion.div
                  initial={false}
                  animate={{ width: isDone ? '100%' : isActive ? '50%' : '0%' }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-y-0 left-0 rounded-full"
                  style={{
                    background:
                      'linear-gradient(90deg, #60a5fa 0%, #3b82f6 100%)'
                  }}
                />
              </div>
            )}
          </div>
        )
      })}
    </div>
  )
}
