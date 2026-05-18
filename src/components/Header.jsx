import { motion } from 'framer-motion'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ArrowRight, Phone } from 'lucide-react'
import Logo from './Logo'

export default function Header() {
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
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative z-50 pt-3 sm:pt-5 px-3 sm:px-6"
    >
      <div className="max-w-5xl mx-auto">
        <div
          className="relative flex items-center justify-between gap-3 px-3 sm:px-4 py-3
                     rounded-2xl bg-white/75 backdrop-blur-xl
                     ring-1 ring-ink-200/60"
          style={{
            boxShadow:
              '0 1px 0 rgba(255,255,255,0.7) inset, 0 4px 16px -8px rgba(15,28,51,0.08)'
          }}
        >
          {/* Left — Logo */}
          <div className="flex items-center min-w-0">
            <Link to="/" className="inline-flex items-center transition-transform hover:scale-[1.02]">
              <Logo />
            </Link>
          </div>

          {/* Right — Call + CTA */}
          <div className="flex items-center gap-2">
            <motion.a
              href="tel:+37060131453"
              whileTap={{ scale: 0.97 }}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl
                         text-[12.5px] font-semibold text-ink-900
                         bg-white ring-1 ring-ink-200 hover:ring-ink-300 hover:bg-ink-50
                         transition-all duration-200"
              style={{ boxShadow: '0 1px 0 rgba(255,255,255,0.7) inset, 0 2px 6px -2px rgba(15,28,51,0.08)' }}
            >
              <Phone size={13} strokeWidth={2.4} className="text-brand-600" />
              <span className="tabular-nums">Skambinti</span>
            </motion.a>
            <motion.button
              onClick={scrollToForm}
              whileTap={{ scale: 0.97 }}
              className="group inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl
                         text-[12.5px] font-semibold text-ink-900
                         bg-white ring-1 ring-ink-200 hover:ring-ink-300 hover:bg-ink-50
                         transition-all duration-200"
              style={{ boxShadow: '0 1px 0 rgba(255,255,255,0.7) inset, 0 2px 6px -2px rgba(15,28,51,0.08)' }}
            >
              <span>Pateikti užklausą</span>
              <ArrowRight
                size={13}
                strokeWidth={2.4}
                className="text-brand-600 transition-transform group-hover:translate-x-0.5"
              />
            </motion.button>
          </div>
        </div>
      </div>
    </motion.header>
  )
}
