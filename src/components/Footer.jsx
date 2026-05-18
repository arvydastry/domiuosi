import { motion } from 'framer-motion'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Phone, Mail, Clock, ArrowUpRight, MapPin, ShieldCheck } from 'lucide-react'
import Logo from './Logo'

const QUICK_LINKS = [
  { label: 'Privatumo politika', to: '/privatumo-politika' },
  { label: 'Naudojimosi sąlygos', to: '/naudojimosi-salygos' },
  { label: 'Slapukų nustatymai', action: 'cookies' }
]

const CATEGORIES = [
  'IT paslaugos',
  'Buhalterija',
  'Marketingas',
  'Teisinės paslaugos',
  'Personalo atranka',
  'Verslo konsultacijos'
]

export default function Footer() {
  const navigate = useNavigate()
  const { pathname } = useLocation()

  const scrollToForm = () => {
    if (pathname !== '/') {
      navigate('/')
      setTimeout(() => {
        document.querySelector('form')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      }, 200)
    } else {
      document.querySelector('form')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }

  return (
    <footer className="relative mt-24 sm:mt-32 bg-white overflow-hidden">
      {/* Top gradient divider */}
      <div className="absolute inset-x-0 top-0 h-px">
        <div className="h-full w-full bg-gradient-to-r from-transparent via-ink-200 to-transparent" />
      </div>

      {/* Decorative top-right glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 right-[-10%] w-[480px] h-[480px] rounded-full blur-3xl opacity-50"
        style={{
          background:
            'radial-gradient(closest-side, rgba(96,165,250,0.18), transparent 70%)'
        }}
      />

      {/* Watermark wordmark */}
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-[-30px] right-[-20px] sm:right-[2%] select-none
                   text-[120px] sm:text-[180px] lg:text-[220px] font-bold tracking-tightest leading-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(15,28,51,0.04) 0%, rgba(15,28,51,0) 100%)',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          color: 'transparent'
        }}
      >
        domiuosi
      </div>

      <div className="relative max-w-6xl mx-auto px-6 sm:px-8 pt-12 sm:pt-16 pb-8">
        {/* Main grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          {/* Brand + CTA */}
          <div className="md:col-span-5">
            <Logo />
            <p className="mt-5 text-[13.5px] text-ink-500 leading-relaxed max-w-sm text-pretty">
              Padedame įmonėms rasti patikimus paslaugų partnerius. Pasiūlymai atrenkami
              individualiai — be šališkumo ir reklamos.
            </p>

            <motion.button
              onClick={scrollToForm}
              whileTap={{ scale: 0.98 }}
              className="mt-6 group inline-flex items-center gap-2 px-4 py-2.5 rounded-xl
                         text-[13px] font-semibold text-white transition-all duration-200"
              style={{
                background: 'linear-gradient(180deg, #60a5fa 0%, #3b82f6 100%)',
                boxShadow:
                  '0 1px 0 rgba(255,255,255,0.25) inset, 0 6px 18px -6px rgba(59,130,246,0.55)'
              }}
            >
              Pateikti užklausą
              <ArrowUpRight
                size={14}
                strokeWidth={2.4}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </motion.button>

            {/* Small trust pill */}
            <div className="mt-6 inline-flex items-center gap-2 px-3 py-1.5 rounded-full
                            bg-emerald-50/60 ring-1 ring-emerald-100 text-[11.5px] text-emerald-700 font-medium">
              <ShieldCheck size={12} strokeWidth={2.2} />
              Saugu · Be įsipareigojimų
            </div>
          </div>

          {/* Kontaktai */}
          <div className="md:col-span-4">
            <div className="text-[11px] uppercase tracking-[0.14em] font-semibold text-ink-400 mb-4">
              Pasiteiravimui
            </div>
            <div className="space-y-2.5">
              <a
                href="tel:+37060131453"
                className="group flex items-center gap-3 px-3.5 py-2.5 rounded-xl border border-ink-200
                           hover:border-brand-200 hover:bg-brand-50/40 transition-all duration-200"
              >
                <span
                  className="w-9 h-9 rounded-lg grid place-items-center text-white shrink-0"
                  style={{
                    background:
                      'linear-gradient(135deg, #60a5fa 0%, #3b82f6 100%)',
                    boxShadow: '0 6px 14px -6px rgba(59,130,246,0.5)'
                  }}
                >
                  <Phone size={14} strokeWidth={2.2} />
                </span>
                <span className="min-w-0">
                  <span className="block text-[14.5px] font-semibold tracking-tight text-ink-900">
                    +370 601 31453
                  </span>
                  <span className="block text-[11px] text-ink-500">Skambinkite tiesiogiai</span>
                </span>
                <ArrowUpRight
                  size={14}
                  strokeWidth={2}
                  className="ml-auto text-ink-300 group-hover:text-brand-600 transition-colors"
                />
              </a>

              <a
                href="mailto:info@domiuosi.lt"
                className="group flex items-center gap-3 px-3.5 py-2.5 rounded-xl border border-ink-200
                           hover:border-brand-200 hover:bg-brand-50/40 transition-all duration-200"
              >
                <span className="w-9 h-9 rounded-lg grid place-items-center bg-ink-50 text-ink-700 shrink-0">
                  <Mail size={14} strokeWidth={2.2} />
                </span>
                <span className="min-w-0">
                  <span className="block text-[14px] font-semibold tracking-tight text-ink-900">
                    info@domiuosi.lt
                  </span>
                  <span className="block text-[11px] text-ink-500">Atsakome per 1 d. d.</span>
                </span>
                <ArrowUpRight
                  size={14}
                  strokeWidth={2}
                  className="ml-auto text-ink-300 group-hover:text-brand-600 transition-colors"
                />
              </a>

              <div className="flex items-center gap-3 px-3.5 py-2 text-[12.5px] text-ink-500">
                <Clock size={13} strokeWidth={2} className="text-ink-400 shrink-0" />
                <span>Darbo laikas: I–V 9:00–18:00</span>
              </div>
            </div>
          </div>

          {/* Greitai */}
          <div className="md:col-span-3">
            <div className="text-[11px] uppercase tracking-[0.14em] font-semibold text-ink-400 mb-4">
              Populiariausios kategorijos
            </div>
            <div className="flex flex-wrap gap-1.5 mb-7">
              {CATEGORIES.map((c) => (
                <button
                  key={c}
                  onClick={scrollToForm}
                  className="px-2.5 py-1 rounded-full bg-ink-50 hover:bg-brand-50 hover:text-brand-700
                             text-[11.5px] font-medium text-ink-600 transition-colors"
                >
                  {c}
                </button>
              ))}
            </div>

            <div className="text-[11px] uppercase tracking-[0.14em] font-semibold text-ink-400 mb-3">
              Greitai
            </div>
            <ul className="space-y-1.5">
              {QUICK_LINKS.map((l) => (
                <li key={l.label}>
                  {l.action === 'cookies' ? (
                    <button
                      onClick={() => {
                        try { localStorage.removeItem('domiuosi_cookies_v1') } catch {}
                        window.location.reload()
                      }}
                      className="group inline-flex items-center gap-1 text-[12.5px] text-ink-600 hover:text-ink-900 transition-colors"
                    >
                      {l.label}
                      <ArrowUpRight
                        size={11}
                        strokeWidth={2}
                        className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all"
                      />
                    </button>
                  ) : (
                    <Link
                      to={l.to}
                      className="group inline-flex items-center gap-1 text-[12.5px] text-ink-600 hover:text-ink-900 transition-colors"
                    >
                      {l.label}
                      <ArrowUpRight
                        size={11}
                        strokeWidth={2}
                        className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all"
                      />
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-ink-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3 text-[12px] text-ink-400">
            <span>© {new Date().getFullYear()} domiuosi.lt</span>
            <span className="text-ink-200">·</span>
            <span>Visos teisės saugomos</span>
          </div>
          <div className="flex items-center gap-1.5 text-[11.5px] text-ink-500">
            <MapPin size={12} strokeWidth={2} className="text-ink-400" />
            <span>Sukurta Lietuvoje</span>
            <span className="text-ink-200">·</span>
            <span className="font-medium">Verslo paslaugų užklausos</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
