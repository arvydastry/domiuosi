import { motion } from 'framer-motion'
import {
  PenLine,
  HeartHandshake,
  BadgeCheck,
  ArrowRight,
  Clock,
  Sparkles
} from 'lucide-react'

const STEPS = [
  {
    n: '01',
    icon: PenLine,
    title: 'Užpildykite formą',
    desc: 'Pateikite trumpą informaciją apie savo poreikį — užtruks vos apie 2 minutes.',
    meta: '~2 min'
  },
  {
    n: '02',
    icon: HeartHandshake,
    title: 'Susisieksime su Jumis',
    desc: 'Patikslinsime detales ir įvertinsime tinkamiausius rinkos variantus.',
    meta: '1 darbo diena'
  },
  {
    n: '03',
    icon: BadgeCheck,
    title: 'Gausite atrinktus pasiūlymus',
    desc: 'Tiekėjus parinksime objektyviai — pagal poreikio atitikimą ir patikimumą.',
    meta: 'Iki 3 d. d.'
  }
]

export default function ProcessSteps() {
  return (
    <section className="relative">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-10 sm:mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full
                          bg-white/80 backdrop-blur border border-ink-200/70
                          text-[11px] uppercase tracking-[0.14em] font-semibold text-ink-500">
            <Sparkles size={12} strokeWidth={2.2} className="text-brand-500" />
            Procesas
          </div>
          <h2 className="mt-4 text-[28px] sm:text-[34px] leading-[1.1] font-semibold tracking-tightest text-ink-900 text-balance">
            Trys paprasti žingsniai
          </h2>
          <p className="mt-3 text-[15px] sm:text-[16px] text-ink-500 max-w-lg mx-auto text-pretty">
            Nuo Jūsų užklausos iki atrinktų pasiūlymų — be ilgų paieškų ir derybų.
          </p>
        </motion.div>

        {/* Steps with connectors */}
        <div className="relative">
          {/* Dashed connector line on desktop */}
          <div
            aria-hidden
            className="hidden md:block absolute top-[60px] left-[16.66%] right-[16.66%] h-px pointer-events-none"
          >
            <div
              className="w-full h-full"
              style={{
                background:
                  'repeating-linear-gradient(to right, rgba(59,130,246,0.35) 0 6px, transparent 6px 12px)'
              }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 relative">
            {STEPS.map((s, i) => {
              const Icon = s.icon
              return (
                <motion.div
                  key={s.n}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.55, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="relative"
                >
                  {/* Connector arrow between cards on desktop */}
                  {i < STEPS.length - 1 && (
                    <motion.div
                      aria-hidden
                      initial={{ opacity: 0, scale: 0.5 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.4 + i * 0.1, duration: 0.4 }}
                      className="hidden md:flex absolute top-[44px] -right-3 z-10 w-7 h-7 rounded-full bg-white ring-1 ring-ink-200 grid place-items-center"
                      style={{ boxShadow: '0 4px 12px -4px rgba(15,28,51,0.18)' }}
                    >
                      <ArrowRight size={13} strokeWidth={2.4} className="text-brand-600" />
                    </motion.div>
                  )}

                  <div
                    className="relative h-full bg-white rounded-2xl p-6 ring-1 ring-ink-200/70 transition-all duration-300 group hover:-translate-y-1 hover:ring-brand-200"
                    style={{
                      boxShadow:
                        '0 1px 0 rgba(255,255,255,0.95) inset, 0 8px 24px -12px rgba(15,28,51,0.12), 0 16px 40px -16px rgba(59,130,246,0.1)'
                    }}
                  >
                    {/* Decorative corner gradient */}
                    <div
                      aria-hidden
                      className="pointer-events-none absolute top-0 right-0 w-32 h-32 rounded-tr-2xl rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      style={{
                        background:
                          'radial-gradient(circle at top right, rgba(96,165,250,0.18), transparent 70%)'
                      }}
                    />

                    <div className="relative flex items-start justify-between mb-5">
                      <div
                        className="w-14 h-14 rounded-2xl grid place-items-center text-white transition-transform duration-300 group-hover:scale-105"
                        style={{
                          background:
                            'linear-gradient(135deg, #60a5fa 0%, #3b82f6 100%)',
                          boxShadow:
                            '0 1px 0 rgba(255,255,255,0.3) inset, 0 10px 24px -10px rgba(59,130,246,0.55), 0 0 0 4px rgba(59,130,246,0.06)'
                        }}
                      >
                        <Icon size={22} strokeWidth={2} />
                      </div>
                      <span className="font-mono text-[10.5px] font-semibold tracking-[0.16em] text-ink-300 tabular-nums">
                        ŽINGSNIS {s.n}
                      </span>
                    </div>

                    <h3 className="relative text-[18px] font-semibold tracking-tighter text-ink-900 leading-tight">
                      {s.title}
                    </h3>
                    <p className="relative mt-2 text-[13.5px] text-ink-500 leading-relaxed text-pretty">
                      {s.desc}
                    </p>

                    <div className="relative mt-5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-brand-50/80 ring-1 ring-brand-100 text-[11.5px] font-medium text-brand-700">
                      <Clock size={11} strokeWidth={2.2} />
                      {s.meta}
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
