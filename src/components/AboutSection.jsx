import { motion } from 'framer-motion'
import { Building2, Target, Award, Star, ShieldCheck, ScanSearch } from 'lucide-react'

const PEXELS = (id) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=720&h=480&dpr=1&fit=crop`

const CRITERIA = [
  {
    icon: Target,
    title: 'Poreikio atitikimas',
    desc: 'Vertiname, ar tiekėjas turi konkrečios srities patirtį, kuri atitinka Jūsų užklausą.',
    image: PEXELS(3184339),
    tint: 'from-[#6ea1d6]/40 to-[#3b82f6]/35'
  },
  {
    icon: Award,
    title: 'Įmonės patirtis',
    desc: 'Atsižvelgiame į projektų skaičių, įmonės brandumą, komandos kompetencijas.',
    image: PEXELS(3182834),
    tint: 'from-[#5b8fc9]/40 to-[#1d4ed8]/30'
  },
  {
    icon: Star,
    title: 'Klientų atsiliepimai',
    desc: 'Renkame ir analizuojame realių klientų vertinimus bei rekomendacijas.',
    image: PEXELS(1181605),
    tint: 'from-[#60a5fa]/40 to-[#3b82f6]/35'
  },
  {
    icon: ShieldCheck,
    title: 'Patikimumo signalai',
    desc: 'Bendruomenių vertinimas, sertifikatai, viešieji registrai ir kiti rodikliai.',
    image: PEXELS(3184465),
    tint: 'from-[#7eaad9]/40 to-[#1e40af]/30'
  }
]

export default function AboutSection() {
  return (
    <section className="relative mt-20 sm:mt-28">
      <div className="max-w-6xl mx-auto px-6 sm:px-8">
        <div className="relative">
          {/* Soft backdrop */}
          <div
            aria-hidden
            className="absolute -inset-4 sm:-inset-8 rounded-[32px] -z-10"
            style={{
              background:
                'radial-gradient(120% 80% at 50% 0%, rgba(96,165,250,0.10), transparent 60%)'
            }}
          />

          {/* Header */}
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
              <Building2 size={12} strokeWidth={2.2} className="text-brand-500" />
              Apie domiuosi.lt
            </div>
            <h2 className="mt-4 text-[28px] sm:text-[34px] leading-[1.1] font-semibold tracking-tightest text-ink-900 text-balance">
              Atrenkame patikimus paslaugų partnerius
            </h2>
            <p className="mt-3 text-[15px] sm:text-[16px] text-ink-500 leading-relaxed max-w-xl mx-auto text-pretty">
              <span className="text-ink-900 font-medium">domiuosi.lt</span> sujungia verslą su patikrintais paslaugų tiekėjais.
              Užklausos vertinamos nešališkai — pagal kelis pagrindinius patikimumo signalus.
            </p>
          </motion.div>

          {/* Criteria grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CRITERIA.map((c, i) => {
              const Icon = c.icon
              return (
                <motion.div
                  key={c.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="group relative bg-white rounded-2xl overflow-hidden ring-1 ring-ink-200/70 hover:ring-brand-200 transition-all duration-300 hover:-translate-y-1"
                  style={{
                    boxShadow:
                      '0 1px 0 rgba(255,255,255,0.95) inset, 0 8px 24px -12px rgba(15,28,51,0.1), 0 16px 40px -16px rgba(59,130,246,0.08)'
                  }}
                >
                  {/* Image header */}
                  <div className="relative h-36 overflow-hidden">
                    {/* Color base (fallback if image fails) */}
                    <div
                      aria-hidden
                      className={`absolute inset-0 bg-gradient-to-br ${c.tint}`}
                    />
                    <img
                      src={c.image}
                      alt=""
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      onError={(e) => { e.currentTarget.style.display = 'none' }}
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    {/* Color tint over image */}
                    <div
                      aria-hidden
                      className={`absolute inset-0 bg-gradient-to-br ${c.tint} mix-blend-multiply`}
                    />
                    {/* Bottom fade to card */}
                    <div
                      aria-hidden
                      className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white via-white/60 to-transparent"
                    />

                    {/* Icon badge */}
                    <div
                      className="absolute top-3 left-3 w-10 h-10 rounded-xl grid place-items-center text-white transition-transform duration-300 group-hover:scale-105"
                      style={{
                        background:
                          'linear-gradient(135deg, #60a5fa 0%, #3b82f6 100%)',
                        boxShadow:
                          '0 1px 0 rgba(255,255,255,0.35) inset, 0 8px 18px -6px rgba(59,130,246,0.65), 0 0 0 3px rgba(255,255,255,0.5)'
                      }}
                    >
                      <Icon size={17} strokeWidth={2} />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="relative px-5 pt-2 pb-5">
                    <h3 className="text-[15px] font-semibold tracking-tight text-ink-900">
                      {c.title}
                    </h3>
                    <p className="mt-1.5 text-[12.5px] sm:text-[13px] text-ink-500 leading-relaxed text-pretty">
                      {c.desc}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* Closing trust line */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-8 flex items-center justify-center gap-2 text-[12.5px] text-ink-500"
          >
            <ScanSearch size={14} strokeWidth={2} className="text-brand-500" />
            <span>
              Be reklamos, be šališkumo — tik realiu atitikimu paremta atranka.
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
