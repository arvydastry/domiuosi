import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Cookie, Settings2, X } from 'lucide-react'

const STORAGE_KEY = 'domiuosi_cookies_v1'

export default function CookieBanner() {
  const [visible, setVisible] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [prefs, setPrefs] = useState({ analytics: false, marketing: false })

  useEffect(() => {
    const t = setTimeout(() => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY)
        if (!saved) setVisible(true)
      } catch {
        setVisible(true)
      }
    }, 800)
    return () => clearTimeout(t)
  }, [])

  const persist = (decision) => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ ...decision, decidedAt: new Date().toISOString() })
      )
    } catch {}
    setVisible(false)
  }

  const acceptAll = () => persist({ essential: true, analytics: true, marketing: true })
  const rejectAll = () => persist({ essential: true, analytics: false, marketing: false })
  const saveSelection = () =>
    persist({ essential: true, analytics: prefs.analytics, marketing: prefs.marketing })

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-3 sm:bottom-5 inset-x-3 sm:inset-x-6 z-[60] flex justify-center pointer-events-none"
        >
          <div
            className="pointer-events-auto w-full max-w-2xl bg-white/95 backdrop-blur-xl rounded-2xl overflow-hidden ring-1 ring-ink-200/70"
            style={{
              boxShadow:
                '0 1px 0 rgba(255,255,255,0.9) inset, 0 16px 40px -12px rgba(15,28,51,0.22), 0 28px 60px -20px rgba(15,28,51,0.28)'
            }}
          >
            {/* Main row */}
            <div className="relative p-4 sm:p-5">
              <div className="flex items-start gap-3 sm:gap-4">
                <div
                  className="w-10 h-10 rounded-xl grid place-items-center text-white shrink-0"
                  style={{
                    background: 'linear-gradient(135deg, #60a5fa 0%, #3b82f6 100%)',
                    boxShadow: '0 6px 14px -6px rgba(59,130,246,0.55)'
                  }}
                >
                  <Cookie size={17} strokeWidth={2.2} />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-[14.5px] font-semibold tracking-tight text-ink-900">
                      Naudojame slapukus
                    </h3>
                    <button
                      onClick={rejectAll}
                      aria-label="Uždaryti ir atmesti"
                      className="-mt-1 -mr-1 p-1 rounded-md text-ink-400 hover:text-ink-700 hover:bg-ink-50 transition-colors"
                    >
                      <X size={14} strokeWidth={2.2} />
                    </button>
                  </div>
                  <p className="mt-1 text-[12.5px] text-ink-500 leading-relaxed text-pretty">
                    Būtinieji slapukai užtikrina platformos veikimą. Su Jūsų sutikimu naudosime
                    ir analitinius slapukus, kurie padeda tobulinti paslaugą.{' '}
                    <Link
                      to="/privatumo-politika"
                      className="text-brand-700 hover:underline font-medium"
                    >
                      Privatumo politika
                    </Link>
                    .
                  </p>

                  {/* Action buttons */}
                  <div className="mt-3.5 flex flex-wrap items-center gap-2">
                    <button
                      onClick={acceptAll}
                      className="inline-flex items-center px-3.5 py-1.5 rounded-lg text-[12.5px] font-semibold text-white transition-all"
                      style={{
                        background: 'linear-gradient(180deg, #60a5fa 0%, #3b82f6 100%)',
                        boxShadow:
                          '0 1px 0 rgba(255,255,255,0.25) inset, 0 4px 12px -4px rgba(59,130,246,0.55)'
                      }}
                    >
                      Sutinku su visais
                    </button>
                    <button
                      onClick={rejectAll}
                      className="inline-flex items-center px-3.5 py-1.5 rounded-lg text-[12.5px] font-semibold text-ink-700 bg-white ring-1 ring-ink-200 hover:bg-ink-50 transition-colors"
                    >
                      Tik būtinieji
                    </button>
                    <button
                      onClick={() => setShowSettings((s) => !s)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[12.5px] font-medium text-ink-600 hover:bg-ink-50 transition-colors"
                    >
                      <Settings2 size={12} strokeWidth={2.2} />
                      {showSettings ? 'Slėpti' : 'Pasirinkti'}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Expandable settings */}
            <AnimatePresence initial={false}>
              {showSettings && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden border-t border-ink-100 bg-ink-50/50"
                >
                  <div className="p-4 sm:p-5 space-y-2">
                    <PrefRow
                      title="Būtinieji slapukai"
                      desc="Reikalingi platformos veikimui, formos pateikimui, saugumo užtikrinimui."
                      checked
                      disabled
                    />
                    <PrefRow
                      title="Analitiniai slapukai"
                      desc="Anonimizuoti duomenys, kurie padeda suprasti, kaip naudojama platforma."
                      checked={prefs.analytics}
                      onChange={(v) => setPrefs((p) => ({ ...p, analytics: v }))}
                    />
                    <PrefRow
                      title="Rinkodaros slapukai"
                      desc="Naudojami tikslingesnių pasiūlymų ir kampanijų rodymui."
                      checked={prefs.marketing}
                      onChange={(v) => setPrefs((p) => ({ ...p, marketing: v }))}
                    />

                    <div className="pt-2 flex justify-end">
                      <button
                        onClick={saveSelection}
                        className="inline-flex items-center px-3.5 py-1.5 rounded-lg text-[12.5px] font-semibold text-ink-900 bg-white ring-1 ring-ink-300 hover:bg-ink-50 transition-colors"
                      >
                        Išsaugoti pasirinkimą
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function PrefRow({ title, desc, checked, disabled, onChange }) {
  return (
    <label className={`flex items-start gap-3 p-3 rounded-xl bg-white ring-1 ring-ink-100 ${disabled ? 'opacity-80' : 'cursor-pointer hover:ring-ink-200'}`}>
      <div className="relative mt-0.5 shrink-0">
        <input
          type="checkbox"
          className="peer sr-only"
          checked={checked}
          disabled={disabled}
          onChange={(e) => onChange?.(e.target.checked)}
        />
        <div
          className={`w-9 h-5 rounded-full transition-colors ${
            checked ? 'bg-brand-500' : 'bg-ink-200'
          } ${disabled ? 'opacity-70' : ''}`}
        >
          <span
            className={`block w-4 h-4 rounded-full bg-white shadow translate-y-0.5 transition-transform ${
              checked ? 'translate-x-4' : 'translate-x-0.5'
            }`}
          />
        </div>
      </div>
      <div className="flex-1">
        <div className="text-[13px] font-semibold text-ink-900 tracking-tight">
          {title}
          {disabled && (
            <span className="ml-2 text-[10.5px] uppercase tracking-[0.12em] font-medium text-ink-400">
              Visada įjungta
            </span>
          )}
        </div>
        <p className="mt-0.5 text-[12px] text-ink-500 leading-relaxed">{desc}</p>
      </div>
    </label>
  )
}
