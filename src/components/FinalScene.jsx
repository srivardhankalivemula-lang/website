import { motion } from 'framer-motion'
import { RotateCcw } from 'lucide-react'
import ParticleBackground from './ParticleBackground'
import Magnetic from './Magnetic'
import { confetti } from '../lib/confetti'
import { birthdayData } from '../data/birthdayData'

export default function FinalScene({ onReplay }) {
  const { final, animation } = birthdayData
  const fire = () => [0, 500, 1100].forEach((d, i) => setTimeout(() => confetti({ x: [0.25, 0.75, 0.5][i], y: 0.4, count: animation.confettiCount, power: 1.2 }), d))
  const words = final.message.split(' ')
  return (
    <motion.section id="finale" className="relative min-h-screen overflow-hidden grid place-items-center px-6 py-24 text-center" onViewportEnter={fire} viewport={{ once: true, amount: 0.5 }}>
      <div className="absolute inset-0" style={{ background: 'radial-gradient(circle at 50% 45%, rgba(255,230,190,.8), rgba(247,198,211,.5) 45%, transparent 75%)' }} />
      <ParticleBackground intensity={1.6} className="absolute inset-0 z-0" />
      <div className="relative z-10 max-w-3xl">
        <h2 className="font-display text-[clamp(1.9rem,6vw,4rem)] leading-tight text-ink">
          {words.map((w, i) => (
            <motion.span key={i} className="inline-block mr-[.28em]" initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }} whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              viewport={{ once: true }} transition={{ delay: i * 0.12, duration: 0.8 }}>{w}</motion.span>
          ))}
        </h2>
        <motion.p className="font-script text-6xl gold-text mt-6" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: words.length * 0.12 + 0.3, duration: 1 }}>♡</motion.p>
        <motion.div className="mt-10" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: words.length * 0.12 + 0.8 }}>
          <Magnetic className="btn" onClick={onReplay}><RotateCcw size={18} />{final.replay}</Magnetic>
        </motion.div>
      </div>
    </motion.section>
  )
}
