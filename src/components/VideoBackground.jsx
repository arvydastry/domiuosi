import { motion } from 'framer-motion'

const EASE = [0.45, 0.05, 0.55, 0.95]

/**
 * Lightweight animated background — 3 pastel blue shades only.
 * Optimized: 3 blobs + 1 sweep + base gradient. GPU-friendly.
 */
export default function VideoBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden -z-10 pointer-events-none">
      {/* Base — bright pastel blue wash */}
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(150deg, #eaf2ff 0%, #d6e6fa 55%, #b9d2f0 100%)'
        }}
      />

      {/* Blob A — deep pastel blue (bottom-left) */}
      <motion.div
        aria-hidden
        animate={{
          x: [0, 140, -40, 0],
          y: [0, -70, 30, 0],
          scale: [1, 1.18, 0.95, 1]
        }}
        transition={{
          x: { duration: 24, repeat: Infinity, ease: EASE },
          y: { duration: 20, repeat: Infinity, ease: EASE },
          scale: { duration: 22, repeat: Infinity, ease: EASE }
        }}
        className="absolute -bottom-44 -left-32 w-[720px] h-[720px] rounded-full blur-3xl will-change-transform"
        style={{
          background:
            'radial-gradient(closest-side, rgba(125,165,215,0.85), rgba(125,165,215,0.25) 55%, transparent 75%)'
        }}
      />

      {/* Blob B — medium pastel sky (top-right) */}
      <motion.div
        aria-hidden
        animate={{
          x: [0, -120, 50, 0],
          y: [0, 80, -30, 0],
          scale: [1, 1.2, 1]
        }}
        transition={{
          x: { duration: 26, repeat: Infinity, ease: EASE },
          y: { duration: 22, repeat: Infinity, ease: EASE },
          scale: { duration: 24, repeat: Infinity, ease: EASE }
        }}
        className="absolute -top-40 -right-28 w-[680px] h-[680px] rounded-full blur-3xl will-change-transform"
        style={{
          background:
            'radial-gradient(closest-side, rgba(170,205,240,0.9), rgba(170,205,240,0.25) 55%, transparent 75%)'
        }}
      />

      {/* Blob C — bright icy highlight (roaming) */}
      <motion.div
        aria-hidden
        animate={{
          x: ['10%', '65%', '30%', '10%'],
          y: ['25%', '55%', '20%', '25%']
        }}
        transition={{ duration: 32, repeat: Infinity, ease: EASE }}
        className="absolute top-0 left-0 w-[520px] h-[520px] rounded-full blur-3xl will-change-transform"
        style={{
          background:
            'radial-gradient(closest-side, rgba(245,250,255,1), rgba(225,238,252,0.3) 55%, transparent 75%)'
        }}
      />

      {/* Single diagonal sheen sweep */}
      <motion.div
        aria-hidden
        initial={{ x: '-40%' }}
        animate={{ x: '140%' }}
        transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
        className="absolute -top-1/2 left-0 w-[50%] h-[200%] -rotate-[14deg] will-change-transform"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.55) 50%, transparent 100%)',
          mixBlendMode: 'screen'
        }}
      />

      {/* Light noise — cheap static layer */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.06] mix-blend-multiply"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='220'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")"
        }}
      />

      {/* Bottom fade to white */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-72 bg-gradient-to-b from-transparent to-white"
      />
    </div>
  )
}
