import { motion } from 'framer-motion'
import RequestForm from '../components/RequestForm'
import ProcessSteps from '../components/ProcessSteps'
import AboutSection from '../components/AboutSection'

export default function Home() {
  return (
    <main className="relative flex-1">
      {/* HERO */}
      <section className="relative pt-6 sm:pt-8 pb-12 sm:pb-16">
        <div className="max-w-5xl mx-auto px-6 sm:px-8">
          {/* Hero with photo background + overlaid text */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative rounded-3xl overflow-hidden mb-8 sm:mb-10"
          >
            <div className="relative h-[440px] sm:h-[480px] lg:h-[520px]">
              <img
                src="https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=1800&dpr=1&fit=crop"
                alt=""
                loading="eager"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  const fallbacks = [
                    'https://images.pexels.com/photos/3727464/pexels-photo-3727464.jpeg?auto=compress&cs=tinysrgb&w=1800',
                    'https://images.pexels.com/photos/5439381/pexels-photo-5439381.jpeg?auto=compress&cs=tinysrgb&w=1800',
                    'https://images.pexels.com/photos/8867434/pexels-photo-8867434.jpeg?auto=compress&cs=tinysrgb&w=1800',
                    'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=1800'
                  ]
                  const i = Number(e.currentTarget.dataset.fbi || 0)
                  if (i < fallbacks.length) {
                    e.currentTarget.dataset.fbi = i + 1
                    e.currentTarget.src = fallbacks[i]
                  } else {
                    e.currentTarget.style.display = 'none'
                  }
                }}
                className="absolute inset-0 w-full h-full object-cover object-[68%_30%]"
              />

              {/* Left-to-right white veil for text readability */}
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-r from-white via-white/85 to-white/0
                           sm:from-white sm:via-white/75 sm:to-white/0"
              />

              {/* Bottom fade for smooth transition into form */}
              <div
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-white via-white/60 to-transparent"
              />

              {/* Text content */}
              <div className="relative h-full flex items-center">
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
                  className="px-6 sm:px-10 lg:px-14 max-w-xl"
                >
                  <h1 className="text-[32px] sm:text-[40px] lg:text-[48px] leading-[1.05] font-semibold tracking-tightest text-ink-900 text-balance">
                    Verslo paslaugos,{' '}
                    <span className="relative inline-block">
                      <span className="relative z-10">parinktos pagal</span>
                      <span className="absolute left-0 right-0 bottom-1 h-2 bg-brand-200/70 -z-0 rounded-sm" />
                    </span>{' '}
                    Jūsų poreikį.
                  </h1>

                  <p className="mt-5 text-[15px] sm:text-[17px] text-ink-600 leading-relaxed max-w-md text-pretty">
                    Aprašykite poreikį — tinkamiausius pasiūlymus iš patikrintų tiekėjų pateiksime mes.
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px] text-ink-600">
                    <div className="flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-ink-400" />
                      Nešališka atranka
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-ink-400" />
                      Verifikuoti tiekėjai
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-ink-400" />
                      Be įsipareigojimų
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <div>
            <RequestForm />
          </div>
        </div>
      </section>

      {/* PROCESS STEPS */}
      <ProcessSteps />

      {/* APIE / KRITERIJAI */}
      <AboutSection />
    </main>
  )
}
