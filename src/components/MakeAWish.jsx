import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import ScrollCue from './ScrollCue'
import { confetti } from '../lib/confetti'
import { birthdayData } from '../data/birthdayData'

const stars = Array.from({ length: 28 }, (_, i) => ({ x: (i * 37) % 100, y: (i * 53) % 100, s: 2 + (i % 3), d: 2 + (i % 5) * 0.7 }))

export default function MakeAWish() {
  const { wish, nav, animation } = birthdayData
  const [text, setText] = useState(''), [sent, setSent] = useState(false), [sentText, setSentText] = useState('')

  const send = () => {
    setSentText(text.trim()); setSent(true)
    confetti({ x: 0.5, y: 0.5, count: animation.confettiCount, power: 1.1 })
    setTimeout(() => confetti({ x: 0.5, y: 0.35, count: Math.round(animation.confettiCount / 2), power: 0.9 }), 700)
  }
  const again = () => { setSent(false); setText('') }

  return (
    <section id="wish" className="relative px-4 py-24 sm:py-32 flex flex-col items-center text-center overflow-hidden">
      <div className="absolute inset-0 -z-0 pointer-events-none" style={{ background: 'radial-gradient(circle at 50% 45%, rgba(255,230,190,.55), rgba(217,200,240,.35) 50%, transparent 75%)' }} />
      {stars.map((s, i) => (
        <motion.span key={i} className="absolute rounded-full bg-gold pointer-events-none" style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.s, height: s.s }}
          animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: s.d, repeat: Infinity, delay: i * 0.15 }} />
      ))}

      <motion.h2 className="relative font-script text-[clamp(3rem,10vw,6rem)] gold-text leading-none" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9 }}>{wish.heading}</motion.h2>
      <motion.p className="relative mt-3 text-ink/70 max-w-md" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.4 }}>{wish.subtitle}</motion.p>

      <div className="relative mt-10 w-full max-w-md min-h-[260px] flex flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          {!sent ? (
            <motion.div key="form" className="glass rounded-[28px] p-6 w-full" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -40, scale: 0.9 }}>
              <motion.div className="text-5xl mb-3" animate={{ rotate: [0, 12, -12, 0], scale: [1, 1.15, 1] }} transition={{ duration: 3, repeat: Infinity }} aria-hidden>🌟</motion.div>
              <label htmlFor="wish-input" className="sr-only">{wish.placeholder}</label>
              <textarea id="wish-input" rows={3} maxLength={160} value={text} onChange={e => setText(e.target.value)} placeholder={wish.placeholder}
                className="w-full rounded-2xl bg-white/60 border border-white/80 px-4 py-3 text-ink placeholder:text-ink/40 font-hand text-2xl resize-none focus:outline-none focus:ring-2 focus:ring-gold" />
              <button className="btn mt-4 w-full" onClick={send}><Sparkles size={18} />{wish.button}</button>
              <p className="text-xs text-ink/50 mt-3">{wish.privacy}</p>
            </motion.div>
          ) : (
            <motion.div key="sent" className="relative w-full flex flex-col items-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <motion.div className="text-6xl" initial={{ y: 80, scale: 0.5, opacity: 0 }} animate={{ y: [80, -10, -40], scale: [0.5, 1.2, 1], opacity: 1 }} transition={{ duration: 1.6 }} aria-hidden>🌠</motion.div>
              {sentText && <motion.p className="font-hand text-3xl text-ink mt-4 max-w-sm break-words" initial={{ opacity: 0, y: 20 }} animate={{ opacity: [0, 1, 1, 0.55], y: [20, 0, -8, -16] }} transition={{ duration: 3.5, times: [0, 0.2, 0.7, 1] }}>“{sentText}”</motion.p>}
              <motion.p className="font-script text-4xl sm:text-5xl text-rose mt-5" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4 }}>{wish.done}</motion.p>
              <motion.p className="text-ink/70 mt-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }}>{wish.doneSub}</motion.p>
              <motion.button className="btn mt-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.6 }} onClick={again}>{wish.another}</motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <ScrollCue to="finale" label={nav.cueFinale} />
    </section>
  )
}
