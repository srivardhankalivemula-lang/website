import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import Magnetic from './Magnetic'
import ParticleBackground from './ParticleBackground'
import { confetti } from '../lib/confetti'
import { birthdayData } from '../data/birthdayData'

const Letters = ({ text, delay = 0, className = '' }) => (
  <span className={className} aria-label={text}>
    {text.split(' ').map((word, wi, arr) => (
      <span key={wi} className="inline-block whitespace-nowrap" aria-hidden>
        {[...word].map((ch, i) => (
          <motion.span key={i} className="inline-block" initial={{ opacity: 0, y: 24, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ delay: delay + (wi * 5 + i) * 0.04, duration: 0.9, ease: 'easeOut' }}>{ch}</motion.span>
        ))}{wi < arr.length - 1 && '\u00A0'}
      </span>
    ))}
  </span>
)

export default function Intro({ onEnter }) {
  const { intro } = birthdayData
  const [step, setStep] = useState(0)
  useEffect(() => { const a = setTimeout(() => setStep(1), 2400), b = setTimeout(() => setStep(2), 3800); return () => { clearTimeout(a); clearTimeout(b) } }, [])
  const go = e => { const r = e.currentTarget.getBoundingClientRect(); confetti({ x: (r.left + r.width / 2) / innerWidth, y: (r.top + r.height / 2) / innerHeight, count: birthdayData.animation.confettiCount, power: 1.1 }); onEnter() }
  return (
    <motion.main className="fixed inset-0 z-10 overflow-hidden grid place-items-center px-6 text-center"
      exit={{ opacity: 0 }}>
      <div className="blob w-[60vmax] h-[60vmax] bg-blush -top-1/4 -left-1/4" />
      <div className="blob w-[50vmax] h-[50vmax] bg-lavender -bottom-1/4 -right-1/4" style={{ animationDelay: '-6s' }} />
      <div className="blob w-[30vmax] h-[30vmax] bg-peach top-1/3 left-1/2" style={{ animationDelay: '-3s' }} />
      <ParticleBackground intensity={1.2} className="absolute inset-0 z-0" />
      <motion.div className="relative z-10 max-w-3xl" initial={{ scale: 1.12 }} animate={{ scale: 1 }} transition={{ duration: 8, ease: 'easeOut' }}>
        <h1 className="font-display text-[clamp(1.9rem,6.5vw,4.4rem)] leading-tight text-ink">
          <Letters text={intro.line1} delay={0.6} />
        </h1>
        <div className="mt-8 min-h-[5rem]">
          {step >= 1 && <h2 className="font-script text-[clamp(2.6rem,9vw,5.5rem)] gold-text leading-none"><Letters text={intro.line2} /></h2>}
        </div>
        <div className="mt-10 min-h-[4rem]">
          {step >= 2 && (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }}>
              <Magnetic className="btn text-lg" onClick={go}><Heart size={18} fill="currentColor" className="text-rose" />{intro.button}</Magnetic>
            </motion.div>
          )}
        </div>
      </motion.div>
    </motion.main>
  )
}
