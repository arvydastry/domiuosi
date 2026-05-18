import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowLeft, Printer, FileText } from 'lucide-react'

export default function LegalLayout({ eyebrow, title, intro, updatedAt, sections = [] }) {
  const [active, setActive] = useState(sections[0]?.id || '')

  useEffect(() => {
    const onScroll = () => {
      let current = sections[0]?.id || ''
      for (const s of sections) {
        const el = document.getElementById(s.id)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top - 120 <= 0) current = s.id
      }
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [sections])

  return (
    <main className="relative flex-1">
      <section className="relative pt-6 sm:pt-10 pb-20 sm:pb-28">
        <div className="max-w-5xl mx-auto px-6 sm:px-8">
          {/* Back link */}
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-ink-500 hover:text-ink-900 transition-colors"
          >
            <ArrowLeft size={13} strokeWidth={2.4} />
            Atgal į pradžią
          </Link>

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 mb-10 sm:mb-12"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full
                            bg-white/80 backdrop-blur border border-ink-200/70
                            text-[11px] uppercase tracking-[0.14em] font-semibold text-ink-500">
              <FileText size={12} strokeWidth={2.2} className="text-brand-500" />
              {eyebrow}
            </div>
            <h1 className="mt-4 text-[32px] sm:text-[40px] lg:text-[44px] leading-[1.1] font-semibold tracking-tightest text-ink-900 text-balance">
              {title}
            </h1>
            {intro && (
              <p className="mt-4 text-[15px] sm:text-[16px] text-ink-500 leading-relaxed max-w-3xl text-pretty">
                {intro}
              </p>
            )}
            <div className="mt-6 flex flex-wrap items-center gap-3 text-[12px] text-ink-500">
              {updatedAt && (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-ink-50 border border-ink-100">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-500" />
                  Atnaujinta: {updatedAt}
                </span>
              )}
              <button
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white ring-1 ring-ink-200 hover:bg-ink-50 transition-colors text-ink-700"
              >
                <Printer size={12} strokeWidth={2.2} />
                Spausdinti
              </button>
            </div>
          </motion.div>

          {/* Content with sidebar TOC */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Sticky TOC */}
            <aside className="lg:col-span-3 hidden lg:block">
              <div className="sticky top-6">
                <div className="text-[11px] uppercase tracking-[0.14em] font-semibold text-ink-400 mb-3">
                  Turinys
                </div>
                <nav className="space-y-1">
                  {sections.map((s, i) => {
                    const isActive = active === s.id
                    return (
                      <a
                        key={s.id}
                        href={`#${s.id}`}
                        className={`block py-1.5 pl-3 border-l-2 text-[13px] leading-snug transition-colors ${
                          isActive
                            ? 'border-brand-500 text-ink-900 font-medium'
                            : 'border-ink-100 text-ink-500 hover:text-ink-900 hover:border-ink-300'
                        }`}
                      >
                        <span className="text-ink-300 font-mono mr-2">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        {s.title}
                      </a>
                    )
                  })}
                </nav>
              </div>
            </aside>

            {/* Sections */}
            <div className="lg:col-span-9">
              <div
                className="relative bg-white rounded-2xl ring-1 ring-ink-200/70 p-6 sm:p-10"
                style={{ boxShadow: '0 1px 0 rgba(255,255,255,0.95) inset, 0 8px 24px -12px rgba(15,28,51,0.08)' }}
              >
                <div className="space-y-10 sm:space-y-12">
                  {sections.map((s, i) => (
                    <section key={s.id} id={s.id} className="scroll-mt-6">
                      <div className="flex items-baseline gap-3 mb-3">
                        <span className="text-[11.5px] font-mono font-semibold text-brand-600 tabular-nums">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <h2 className="text-[18px] sm:text-[20px] font-semibold tracking-tighter text-ink-900">
                          {s.title}
                        </h2>
                      </div>
                      <div className="prose-legal text-[14px] sm:text-[14.5px] text-ink-700 leading-relaxed space-y-3">
                        {s.body}
                      </div>
                    </section>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
