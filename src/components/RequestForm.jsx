import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Loader2,
  ShieldCheck,
  Send,
  Sparkles,
  Cpu,
  Globe,
  Megaphone,
  Calculator,
  Scale,
  Users,
  Briefcase,
  Truck,
  LineChart,
  MoreHorizontal,
  User,
  Building2,
  Mail,
  Phone,
  MapPin,
  Clock,
  Banknote,
  Zap,
  Calendar,
  Infinity as InfinityIcon,
  Lock,
  ClipboardList
} from 'lucide-react'
import Stepper from './Stepper'

const CATEGORIES = [
  { v: 'IT paslaugos', icon: Cpu },
  { v: 'Interneto svetainės ir sistemos', icon: Globe },
  { v: 'Marketingas ir reklama', icon: Megaphone },
  { v: 'Buhalterija', icon: Calculator },
  { v: 'Teisinės paslaugos', icon: Scale },
  { v: 'Personalo atranka', icon: Users },
  { v: 'Biuro paslaugos', icon: Briefcase },
  { v: 'Logistika', icon: Truck },
  { v: 'Verslo konsultacijos', icon: LineChart },
  { v: 'Kita', icon: MoreHorizontal }
]

const COMPANY_SIZES = [
  '1–5 darbuotojai',
  '6–20 darbuotojų',
  '21–50 darbuotojų',
  '51–200 darbuotojų',
  '200+ darbuotojų'
]

const TIMELINES = [
  { v: 'Skubu (per 1 sav.)', icon: Zap },
  { v: '2–4 savaitės', icon: Calendar },
  { v: '1–3 mėnesiai', icon: Calendar },
  { v: 'Lankstu / planuoju', icon: InfinityIcon }
]

const BUDGETS = [
  'Iki 500 €',
  '500–2 000 €',
  '2 000–5 000 €',
  '5 000–15 000 €',
  '15 000 € +',
  'Nesu tikras'
]

const initialData = {
  category: '',
  description: '',
  engagement: '',
  companySize: '',
  city: '',
  timeline: '',
  budget: '',
  requirements: '',
  name: '',
  company: '',
  email: '',
  phone: '',
  consent: false
}

const slideVariants = {
  enter: (dir) => ({ opacity: 0, x: dir > 0 ? 32 : -32 }),
  center: { opacity: 1, x: 0 },
  exit: (dir) => ({ opacity: 0, x: dir > 0 ? -32 : 32 })
}

function ErrorText({ children }) {
  if (!children) return null
  return (
    <motion.p
      initial={{ opacity: 0, y: -4 }}
      animate={{ opacity: 1, y: 0 }}
      className="field-error"
    >
      <AlertCircle size={13} strokeWidth={2} />
      {children}
    </motion.p>
  )
}

/** Input with leading icon */
function IconInput({ icon: Icon, error, ...props }) {
  return (
    <div className="relative">
      <Icon
        size={16}
        strokeWidth={2}
        className="absolute left-3.5 top-1/2 -translate-y-1/2 text-ink-400 pointer-events-none"
      />
      <input
        {...props}
        className={`w-full pl-10 pr-4 py-3 bg-white border rounded-xl
                    text-[15px] text-ink-900 placeholder:text-ink-400
                    transition-all duration-200 outline-none
                    ${error
                      ? 'border-red-300 focus:border-red-400 focus:ring-4 focus:ring-red-100'
                      : 'border-ink-200 hover:border-ink-300 focus:border-brand-600 focus:ring-4 focus:ring-brand-600/10'}`}
      />
    </div>
  )
}

const FORMSUBMIT_ENDPOINT = 'https://formsubmit.co/ajax/info@domiuosi.lt'

export default function RequestForm() {
  const [step, setStep] = useState(1)
  const [dir, setDir] = useState(1)
  const [data, setData] = useState(initialData)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const update = (key, value) => {
    setData((d) => ({ ...d, [key]: value }))
    if (errors[key]) {
      setErrors((e) => {
        const { [key]: _, ...rest } = e
        return rest
      })
    }
  }

  const validate = (which) => {
    const e = {}
    if (which === 1) {
      if (!data.category) e.category = 'Pasirinkite paslaugos kategoriją'
      if (!data.description || data.description.trim().length < 10)
        e.description = 'Aprašykite poreikį (bent 10 simbolių)'
      if (!data.engagement) e.engagement = 'Pasirinkite vieną variantą'
    }
    if (which === 2) {
      if (!data.companySize) e.companySize = 'Pasirinkite įmonės dydį'
      if (!data.city.trim()) e.city = 'Įveskite miestą arba regioną'
      if (!data.timeline) e.timeline = 'Pasirinkite pageidaujamą terminą'
      if (!data.budget) e.budget = 'Pasirinkite biudžeto intervalą'
    }
    if (which === 3) {
      if (!data.name.trim()) e.name = 'Įveskite vardą'
      if (!data.company.trim()) e.company = 'Įveskite įmonės pavadinimą'
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
        e.email = 'Neteisingas el. pašto adresas'
      if (!/^[+\d][\d\s\-()]{6,}$/.test(data.phone))
        e.phone = 'Įveskite telefono numerį'
      if (!data.consent) e.consent = 'Reikalingas sutikimas susisiekti'
    }
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const next = () => {
    if (!validate(step)) return
    setDir(1)
    setStep((s) => Math.min(s + 1, 3))
  }
  const back = () => {
    setDir(-1)
    setStep((s) => Math.max(s - 1, 1))
  }

  const submit = async (e) => {
    e.preventDefault()
    if (!validate(3)) return
    setSubmitting(true)
    setSubmitError('')

    const payload = {
      _subject: `Nauja užklausa: ${data.category}`,
      _template: 'table',
      _captcha: 'false',
      'Paslaugos kategorija': data.category,
      'Poreikio aprašymas': data.description,
      'Bendradarbiavimo pobūdis':
        data.engagement === 'vienkartinis' ? 'Vienkartinis darbas' : 'Ilgalaikis bendradarbiavimas',
      'Įmonės dydis': data.companySize,
      'Miestas / regionas': data.city,
      'Pageidaujamas terminas': data.timeline,
      'Biudžeto intervalas': data.budget,
      'Papildomi reikalavimai': data.requirements || '—',
      'Vardas': data.name,
      'Įmonė': data.company,
      'El. paštas': data.email,
      'Telefonas': data.phone
    }

    try {
      const res = await fetch(FORMSUBMIT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: JSON.stringify(payload)
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok || json.success === 'false') {
        throw new Error(json.message || 'Submission failed')
      }
      setSubmitted(true)
    } catch (err) {
      setSubmitError(
        'Nepavyko išsiųsti užklausos. Bandykite dar kartą arba parašykite tiesiogiai info@domiuosi.lt'
      )
    } finally {
      setSubmitting(false)
    }
  }

  const reset = () => {
    setData(initialData)
    setErrors({})
    setStep(1)
    setDir(1)
    setSubmitted(false)
    setSubmitError('')
  }

  const headerCopy = useMemo(() => {
    if (step === 1) return {
      eyebrow: 'Paslauga',
      title: 'Kokia paslauga domina?',
      subtitle: 'Pasirinkite kategoriją ir trumpai aprašykite savo poreikį.',
      icon: ClipboardList
    }
    if (step === 2) return {
      eyebrow: 'Poreikis',
      title: 'Papasakokite apie įmonės poreikį',
      subtitle: 'Tai padės atrinkti tinkamiausius paslaugų tiekėjus.',
      icon: Building2
    }
    return {
      eyebrow: 'Kontaktai',
      title: 'Kur pateikti pasiūlymus?',
      subtitle: 'Susisieksime su Jumis per 1 darbo dieną.',
      icon: Send
    }
  }, [step])

  const progressPct = Math.round(((step - 1) / 3) * 100 + 16)

  if (submitted) return <SuccessScreen onReset={reset} email={data.email} />

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
      className="relative"
    >
      {/* Soft outer glow halo */}
      <div
        aria-hidden
        className="absolute -inset-6 rounded-[36px] bg-gradient-to-b from-white/50 via-brand-100/30 to-brand-200/20 blur-2xl -z-10 opacity-90"
      />
      <div
        aria-hidden
        className="absolute -inset-2 rounded-[28px] bg-gradient-to-b from-white/70 to-brand-200/30 blur-xl -z-10"
      />

      <div
        className="relative bg-white/95 backdrop-blur-xl rounded-2xl overflow-hidden ring-1 ring-ink-900/[0.04]"
        style={{
          boxShadow: [
            '0 1px 0 rgba(255,255,255,0.95) inset',
            '0 0 0 1px rgba(15,28,51,0.06)',
            '0 2px 6px -2px rgba(15,28,51,0.08)',
            '0 16px 32px -12px rgba(15,28,51,0.18)',
            '0 32px 72px -16px rgba(15,28,51,0.28)',
            '0 24px 60px -12px rgba(59,130,246,0.22)'
          ].join(', ')
        }}
      >

        {/* Decorative corner gradient */}
        <div
          aria-hidden
          className="pointer-events-none absolute -top-32 -right-24 w-[420px] h-[420px] rounded-full blur-3xl opacity-60"
          style={{ background: 'radial-gradient(closest-side, rgba(186,219,250,0.7), transparent 70%)' }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-24 -left-24 w-[320px] h-[320px] rounded-full blur-3xl opacity-50"
          style={{ background: 'radial-gradient(closest-side, rgba(208,224,243,0.6), transparent 70%)' }}
        />

        {/* Top progress band */}
        <div className="relative px-6 sm:px-8 pt-6 sm:pt-7 pb-5">
          <div className="flex items-center justify-between mb-5">
            <p className="text-[11.5px] uppercase tracking-[0.14em] font-medium text-ink-400">
              Užklausos forma
            </p>
            <div className="flex items-center gap-2 text-[11.5px] font-medium text-ink-500 tabular-nums">
              <span>{step} <span className="text-ink-300">iš</span> 3</span>
              <span className="w-12 h-1 bg-ink-100 rounded-full overflow-hidden">
                <motion.span
                  className="block h-full rounded-full"
                  initial={false}
                  animate={{ width: `${progressPct}%` }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  style={{
                    background:
                      'linear-gradient(90deg, #60a5fa 0%, #3b82f6 100%)'
                  }}
                />
              </span>
            </div>
          </div>
          <Stepper current={step} total={3} />
        </div>

        {/* Header divider with gradient */}
        <div className="relative h-px">
          <div className="absolute inset-x-6 sm:inset-x-8 h-px bg-gradient-to-r from-transparent via-ink-200 to-transparent" />
        </div>

        <form onSubmit={submit} className="relative px-6 sm:px-8 py-7 sm:py-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={`hdr-${step}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="mb-7 flex items-start gap-4"
            >
              <div className="relative shrink-0">
                <div
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl grid place-items-center"
                  style={{
                    background:
                      'linear-gradient(135deg, #60a5fa 0%, #3b82f6 100%)',
                    boxShadow:
                      '0 1px 0 rgba(255,255,255,0.25) inset, 0 10px 28px -8px rgba(59,130,246,0.55), 0 0 0 4px rgba(59,130,246,0.08)'
                  }}
                >
                  <headerCopy.icon size={20} strokeWidth={2} className="text-white" />
                </div>
                <span
                  aria-hidden
                  className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-white grid place-items-center text-[10px] font-bold text-[#3b82f6] ring-2 ring-white"
                  style={{ boxShadow: '0 2px 6px -2px rgba(59,130,246,0.4)' }}
                >
                  {step}
                </span>
              </div>
              <div className="min-w-0 pt-0.5">
                <p className="text-[11.5px] uppercase tracking-[0.14em] font-semibold text-[#3b82f6] mb-1">
                  {headerCopy.eyebrow}
                </p>
                <h2 className="text-[22px] sm:text-[26px] leading-[1.15] font-semibold tracking-tighter text-ink-900">
                  {headerCopy.title}
                </h2>
                <p className="mt-1.5 text-[13.5px] text-ink-500 leading-relaxed text-pretty">
                  {headerCopy.subtitle}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="relative min-h-[420px]">
            <AnimatePresence mode="wait" custom={dir}>
              <motion.div
                key={step}
                custom={dir}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              >
                {step === 1 && <Step1 data={data} update={update} errors={errors} />}
                {step === 2 && <Step2 data={data} update={update} errors={errors} />}
                {step === 3 && <Step3 data={data} update={update} errors={errors} />}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Submit error */}
          {submitError && (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 flex items-start gap-2 p-3 rounded-xl bg-red-50 ring-1 ring-red-200 text-[13px] text-red-700"
            >
              <AlertCircle size={14} strokeWidth={2.2} className="mt-0.5 shrink-0" />
              <span>{submitError}</span>
            </motion.div>
          )}

          {/* Footer actions */}
          <div className="mt-8 pt-6 border-t border-ink-100 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={back}
              disabled={step === 1}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-[13.5px] font-medium text-ink-700 rounded-lg
                         transition-colors hover:bg-ink-50 disabled:opacity-0 disabled:pointer-events-none"
            >
              <ArrowLeft size={15} strokeWidth={2.2} /> Atgal
            </button>

            {step < 3 ? (
              <button
                type="button"
                onClick={next}
                className="group relative inline-flex items-center gap-2 px-6 py-3 text-[14px] font-semibold
                           text-white rounded-xl
                           hover:brightness-[1.05] active:scale-[0.98]
                           transition-all duration-200 overflow-hidden"
                style={{
                  background: 'linear-gradient(180deg, #60a5fa 0%, #3b82f6 100%)',
                  boxShadow: '0 1px 0 rgba(255,255,255,0.25) inset, 0 6px 18px -6px rgba(59,130,246,0.6), 0 2px 6px -2px rgba(59,130,246,0.35)'
                }}
              >
                <span className="relative z-10">Toliau</span>
                <ArrowRight
                  size={15}
                  strokeWidth={2.4}
                  className="relative z-10 transition-transform group-hover:translate-x-0.5"
                />
                <span
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-150%] group-hover:translate-x-[150%] transition-transform duration-700"
                />
              </button>
            ) : (
              <button
                type="submit"
                disabled={submitting}
                className="group relative inline-flex items-center gap-2 px-6 py-3 text-[14px] font-semibold
                           text-white rounded-xl active:scale-[0.98] disabled:opacity-80 disabled:cursor-not-allowed
                           transition-all duration-200 overflow-hidden"
                style={{
                  background: 'linear-gradient(180deg, #60a5fa 0%, #3b82f6 100%)',
                  boxShadow: '0 1px 0 rgba(255,255,255,0.25) inset, 0 6px 18px -4px rgba(59,130,246,0.55), 0 10px 26px -8px rgba(59,130,246,0.4)'
                }}
              >
                {submitting ? (
                  <>
                    <Loader2 size={15} className="animate-spin" />
                    Siunčiama…
                  </>
                ) : (
                  <>
                    <Send size={14} strokeWidth={2.4} />
                    Pateikti užklausą
                    <span
                      aria-hidden
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent translate-x-[-150%] group-hover:translate-x-[150%] transition-transform duration-700"
                    />
                  </>
                )}
              </button>
            )}
          </div>
        </form>

        {/* Trust footer */}
        <div className="relative px-6 sm:px-8 py-4 bg-ink-50/70 border-t border-ink-100 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-[12px] text-ink-500">
            <Lock size={13} strokeWidth={2} className="text-ink-400" />
            <span>Duomenys naudojami tik užklausos vertinimui</span>
          </div>
          <span className="hidden sm:flex items-center gap-1.5 text-[12px] text-ink-400">
            <Sparkles size={12} strokeWidth={2} className="text-brand-500" />
            ~2 min užtruks
          </span>
        </div>
      </div>
    </motion.div>
  )
}

/* -------- STEP 1 -------- */
function Step1({ data, update, errors }) {
  return (
    <div className="grid grid-cols-1 gap-7">
      <div>
        <label className="field-label">Paslaugos kategorija</label>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
          {CATEGORIES.map(({ v, icon: Icon }) => {
            const active = data.category === v
            return (
              <motion.button
                key={v}
                type="button"
                onClick={() => update('category', v)}
                whileTap={{ scale: 0.97 }}
                className={`group relative flex flex-col items-start gap-2 p-3 rounded-xl border text-left transition-all duration-200
                  ${active
                    ? 'border-[#3b82f6] bg-[#3b82f6] text-white shadow-[0_6px_18px_-6px_rgba(59,130,246,0.55)]'
                    : 'border-ink-200 bg-white hover:border-ink-300 hover:shadow-[0_4px_12px_-6px_rgba(15,28,51,0.15)] hover:-translate-y-0.5'}`}
              >
                <div
                  className={`w-8 h-8 rounded-lg grid place-items-center transition-colors
                    ${active ? 'bg-white/15 text-white' : 'bg-ink-50 text-ink-700 group-hover:bg-brand-50 group-hover:text-brand-700'}`}
                >
                  <Icon size={15} strokeWidth={2} />
                </div>
                <span className={`text-[12.5px] font-medium leading-tight ${active ? 'text-white' : 'text-ink-900'}`}>
                  {v}
                </span>
                {active && (
                  <motion.span
                    layoutId="cat-check"
                    className="absolute top-2 right-2 w-4 h-4 rounded-full bg-white grid place-items-center"
                  >
                    <CheckCircle2 className="text-[#3b82f6]" size={12} strokeWidth={2.5} />
                  </motion.span>
                )}
              </motion.button>
            )
          })}
        </div>
        <ErrorText>{errors.category}</ErrorText>
      </div>

      <div>
        <label className="field-label">Trumpas poreikio aprašymas</label>
        <div className="relative">
          <textarea
            className="field-textarea"
            rows={4}
            maxLength={600}
            placeholder="Pvz.: ieškome ilgalaikio partnerio mėnesinei buhalterijai. Įmonė vykdo e-prekybą, ~120 sąskaitų per mėnesį."
            value={data.description}
            onChange={(e) => update('description', e.target.value)}
          />
          <span className="absolute bottom-2.5 right-3 text-[11px] text-ink-400 bg-white/80 px-1.5 rounded">
            {data.description.length}/600
          </span>
        </div>
        <ErrorText>{errors.description}</ErrorText>
      </div>

      <div>
        <label className="field-label">Bendradarbiavimo pobūdis</label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {[
            { v: 'vienkartinis', t: 'Vienkartinis darbas', d: 'Konkretus projektas su pabaiga', icon: Zap },
            { v: 'ilgalaikis', t: 'Ilgalaikis bendradarbiavimas', d: 'Nuolatinė ar pasikartojanti paslauga', icon: InfinityIcon }
          ].map((opt) => {
            const active = data.engagement === opt.v
            const Icon = opt.icon
            return (
              <motion.button
                key={opt.v}
                type="button"
                onClick={() => update('engagement', opt.v)}
                whileTap={{ scale: 0.98 }}
                className={`relative text-left p-4 rounded-xl border transition-all duration-200
                  ${active
                    ? 'border-[#3b82f6] bg-[#3b82f6] text-white shadow-[0_8px_22px_-8px_rgba(59,130,246,0.55)]'
                    : 'border-ink-200 bg-white hover:border-ink-300 hover:shadow-[0_4px_12px_-6px_rgba(15,28,51,0.12)] hover:-translate-y-0.5'}`}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-9 h-9 rounded-lg grid place-items-center shrink-0 ${active ? 'bg-white/20' : 'bg-brand-50'}`}>
                    <Icon size={16} strokeWidth={2} className={active ? 'text-white' : 'text-brand-700'} />
                  </div>
                  <div>
                    <div className={`text-[14px] font-semibold tracking-tight ${active ? 'text-white' : 'text-ink-900'}`}>
                      {opt.t}
                    </div>
                    <div className={`text-[12.5px] mt-0.5 ${active ? 'text-white/80' : 'text-ink-500'}`}>
                      {opt.d}
                    </div>
                  </div>
                </div>
                {active && (
                  <span className="absolute top-3 right-3 w-5 h-5 rounded-full bg-white grid place-items-center">
                    <CheckCircle2 className="text-[#3b82f6]" size={13} strokeWidth={2.5} />
                  </span>
                )}
              </motion.button>
            )
          })}
        </div>
        <ErrorText>{errors.engagement}</ErrorText>
      </div>
    </div>
  )
}

/* -------- STEP 2 -------- */
function Step2({ data, update, errors }) {
  return (
    <div className="grid grid-cols-1 gap-7">
      {/* Company size — pill cards */}
      <div>
        <label className="field-label flex items-center gap-1.5">
          <Users size={13} strokeWidth={2} className="text-ink-400" />
          Įmonės dydis
        </label>
        <div className="flex flex-wrap gap-2">
          {COMPANY_SIZES.map((s) => {
            const active = data.companySize === s
            return (
              <button
                key={s}
                type="button"
                onClick={() => update('companySize', s)}
                className={`px-4 py-2.5 text-[13px] font-medium rounded-xl border transition-all duration-200
                  ${active
                    ? 'border-[#3b82f6] bg-[#3b82f6] text-white shadow-[0_4px_14px_-4px_rgba(59,130,246,0.5)]'
                    : 'border-ink-200 bg-white text-ink-700 hover:border-ink-300 hover:bg-ink-50'}`}
              >
                {s}
              </button>
            )
          })}
        </div>
        <ErrorText>{errors.companySize}</ErrorText>
      </div>

      {/* City + Timeline grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="field-label flex items-center gap-1.5">
            <MapPin size={13} strokeWidth={2} className="text-ink-400" />
            Miestas / regionas
          </label>
          <IconInput
            icon={MapPin}
            type="text"
            placeholder="Pvz.: Vilnius / nuotoliu"
            value={data.city}
            onChange={(e) => update('city', e.target.value)}
            error={errors.city}
          />
          <ErrorText>{errors.city}</ErrorText>
        </div>

        <div>
          <label className="field-label flex items-center gap-1.5">
            <Clock size={13} strokeWidth={2} className="text-ink-400" />
            Pageidaujamas terminas
          </label>
          <div className="grid grid-cols-2 gap-2">
            {TIMELINES.map(({ v, icon: Icon }) => {
              const active = data.timeline === v
              return (
                <button
                  key={v}
                  type="button"
                  onClick={() => update('timeline', v)}
                  className={`flex items-center gap-2 px-3 py-2.5 text-[12.5px] font-medium rounded-xl border transition-all duration-200 text-left
                    ${active
                      ? 'border-[#3b82f6] bg-[#3b82f6] text-white shadow-[0_4px_14px_-4px_rgba(59,130,246,0.5)]'
                      : 'border-ink-200 bg-white text-ink-700 hover:border-ink-300 hover:bg-ink-50'}`}
                >
                  <Icon size={13} strokeWidth={2} className={active ? 'text-white' : 'text-ink-400'} />
                  <span>{v}</span>
                </button>
              )
            })}
          </div>
          <ErrorText>{errors.timeline}</ErrorText>
        </div>
      </div>

      {/* Budget pills */}
      <div>
        <label className="field-label flex items-center gap-1.5">
          <Banknote size={13} strokeWidth={2} className="text-ink-400" />
          Biudžeto intervalas
        </label>
        <div className="flex flex-wrap gap-2">
          {BUDGETS.map((b) => {
            const active = data.budget === b
            return (
              <button
                key={b}
                type="button"
                onClick={() => update('budget', b)}
                className={`px-4 py-2.5 text-[13px] font-medium rounded-xl border transition-all duration-200
                  ${active
                    ? 'border-[#3b82f6] bg-[#3b82f6] text-white shadow-[0_4px_14px_-4px_rgba(59,130,246,0.5)]'
                    : 'border-ink-200 bg-white text-ink-700 hover:border-ink-300 hover:bg-ink-50'}`}
              >
                {b}
              </button>
            )
          })}
        </div>
        <ErrorText>{errors.budget}</ErrorText>
      </div>

      <div>
        <label className="field-label">
          Papildomi reikalavimai <span className="text-ink-400 font-normal">(neprivaloma)</span>
        </label>
        <textarea
          className="field-textarea"
          rows={3}
          maxLength={400}
          placeholder="Pvz.: reikalinga sutartis su NDA, sertifikuoti specialistai, ISO standartai."
          value={data.requirements}
          onChange={(e) => update('requirements', e.target.value)}
        />
      </div>
    </div>
  )
}

/* -------- STEP 3 -------- */
function Step3({ data, update, errors }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
      <div>
        <label className="field-label">Vardas</label>
        <IconInput
          icon={User}
          type="text"
          placeholder="Vardenis"
          value={data.name}
          onChange={(e) => update('name', e.target.value)}
          error={errors.name}
        />
        <ErrorText>{errors.name}</ErrorText>
      </div>

      <div>
        <label className="field-label">Įmonės pavadinimas</label>
        <IconInput
          icon={Building2}
          type="text"
          placeholder="UAB „Pavyzdys“"
          value={data.company}
          onChange={(e) => update('company', e.target.value)}
          error={errors.company}
        />
        <ErrorText>{errors.company}</ErrorText>
      </div>

      <div>
        <label className="field-label">El. paštas</label>
        <IconInput
          icon={Mail}
          type="email"
          inputMode="email"
          placeholder="vardas@imone.lt"
          value={data.email}
          onChange={(e) => update('email', e.target.value)}
          error={errors.email}
        />
        <ErrorText>{errors.email}</ErrorText>
      </div>

      <div>
        <label className="field-label">Telefono numeris</label>
        <IconInput
          icon={Phone}
          type="tel"
          inputMode="tel"
          placeholder="+370 600 00000"
          value={data.phone}
          onChange={(e) => update('phone', e.target.value)}
          error={errors.phone}
        />
        <ErrorText>{errors.phone}</ErrorText>
      </div>

      <div className="sm:col-span-2">
        <label className={`flex items-start gap-3 p-4 rounded-xl border cursor-pointer transition-all duration-200
                          ${data.consent
                            ? 'border-[#3b82f6] bg-[#eff6ff] shadow-[0_4px_14px_-6px_rgba(59,130,246,0.35)]'
                            : 'border-ink-200 hover:bg-ink-50/60'}`}>
          <div className="relative mt-0.5 shrink-0">
            <input
              type="checkbox"
              className="peer sr-only"
              checked={data.consent}
              onChange={(e) => update('consent', e.target.checked)}
            />
            <div className={`w-5 h-5 rounded-md border-2 transition-all
                            ${data.consent
                              ? 'bg-[#3b82f6] border-[#3b82f6]'
                              : 'bg-white border-ink-300'}`}>
              {data.consent && (
                <CheckCircle2 className="text-white" size={16} strokeWidth={3} />
              )}
            </div>
          </div>
          <span className="text-[13.5px] leading-relaxed text-ink-700">
            Sutinku, kad domiuosi.lt susisiektų su manimi dėl pateiktos užklausos ir tvarkytų pateiktus duomenis pagal privatumo politiką.
          </span>
        </label>
        <ErrorText>{errors.consent}</ErrorText>
      </div>
    </div>
  )
}

/* -------- SUCCESS -------- */
function SuccessScreen({ onReset, email }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.98, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="relative bg-white/95 backdrop-blur-xl border border-white/70 rounded-2xl overflow-hidden"
      style={{ boxShadow: '0 1px 0 rgba(255,255,255,0.9) inset, 0 24px 60px -12px rgba(15,28,51,0.18), 0 8px 24px -8px rgba(59,130,246,0.12)' }}
    >
      {/* Decorative corner glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -right-24 w-[420px] h-[420px] rounded-full blur-3xl opacity-60"
        style={{ background: 'radial-gradient(closest-side, rgba(186,219,250,0.7), transparent 70%)' }}
      />

      <div className="relative px-6 sm:px-10 py-12 sm:py-14 text-center">
        <motion.div
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.15, type: 'spring', stiffness: 220, damping: 18 }}
          className="mx-auto w-16 h-16 rounded-full bg-emerald-50 grid place-items-center ring-8 ring-emerald-50/60"
        >
          <CheckCircle2 className="text-emerald-600" size={32} strokeWidth={2} />
        </motion.div>

        <h2 className="mt-6 text-[24px] sm:text-[28px] font-semibold tracking-tighter text-ink-900">
          Ačiū, Jūsų užklausa gauta.
        </h2>
        <p className="mt-3 text-[15px] text-ink-500 max-w-md mx-auto text-pretty">
          Su Jumis susisieksime artimiausiu metu. Patvirtinimą išsiuntėme adresu{' '}
          <span className="text-ink-900 font-medium">{email}</span>.
        </p>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-3 text-left max-w-2xl mx-auto">
          {[
            { t: 'Užklausa peržiūrima', d: 'Įvertinsime poreikį per 1 d. d.' },
            { t: 'Susisieksime', d: 'Patikslinsime detales telefonu ar el. paštu.' },
            { t: 'Gausite pasiūlymus', d: 'Atrinksime tinkamiausius tiekėjus.' }
          ].map((s, i) => (
            <div key={i} className="p-4 rounded-xl bg-ink-50/60 border border-ink-100">
              <div className="text-[11.5px] uppercase tracking-[0.14em] text-brand-600 font-medium">
                Žingsnis {i + 1}
              </div>
              <div className="mt-1 text-[14px] font-semibold text-ink-900">{s.t}</div>
              <div className="mt-0.5 text-[12.5px] text-ink-500">{s.d}</div>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={onReset}
          className="mt-10 inline-flex items-center gap-2 px-5 py-2.5 text-[13.5px] font-medium
                     text-ink-700 border border-ink-200 rounded-lg hover:bg-ink-50 transition-colors"
        >
          Pateikti dar vieną užklausą
        </button>
      </div>
    </motion.div>
  )
}
