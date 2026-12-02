import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { confetti } from '../lib/confetti'
import { birthdayData } from '../data/birthdayData'

const candles = [122, 150, 178]
export default function BirthdayCake() {
  const { reveal, animation } = birthdayData
  const [lit, setLit] = useState(true)
  const toggle = e => {
    if (lit) { const r = e.currentTarget.getBoundingClientRect(); confetti({ x: (r.left + r.width / 2) / innerWidth, y: (r.top + r.height * 0.25) / innerHeight, count: animation.confettiCount * 1.5, power: 1.2 }) }
    setLit(l => !l)
  }
  return (
    <div className="flex flex-col items-center">
      <motion.button onClick={toggle} whileTap={{ scale: 0.96 }} whileHover={{ y: -4 }} aria-label={lit ? 'Blow out the candles' : 'Relight the candles'}
        className="relative bg-transparent border-0 cursor-pointer w-[min(70vw,300px,34vh)]">
        <svg viewBox="0 0 300 300" className="w-full drop-shadow-[0_25px_30px_rgba(180,90,120,.3)]">
          <defs>
            <radialGradient id="glow"><stop offset="0" stopColor="#ffe9a8" stopOpacity=".9" /><stop offset="1" stopColor="#ffe9a8" stopOpacity="0" /></radialGradient>
            <linearGradient id="fl" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#ff8a3d" /><stop offset=".6" stopColor="#ffd25e" /><stop offset="1" stopColor="#fff6c9" /></linearGradient>
            <linearGradient id="gd" x1="0" x2="1"><stop offset="0" stopColor="#c99a4b" /><stop offset=".5" stopColor="#f3e2b5" /><stop offset="1" stopColor="#c99a4b" /></linearGradient>
          </defs>
          <motion.circle cx="150" cy="40" r="70" fill="url(#glow)" animate={{ opacity: lit ? 1 : 0 }} transition={{ duration: 0.5 }} />
          <ellipse cx="150" cy="270" rx="125" ry="14" fill="url(#gd)" />
          <rect x="40" y="190" width="220" height="76" rx="16" fill="#f7b8c8" />
          <path d="M40 206 q16 24 32 0 q16 24 32 0 q16 24 32 0 q16 24 32 0 q16 24 32 0 q16 24 32 0 v-14 h-192z" fill="#fff7ee" />
          <rect x="70" y="130" width="160" height="62" rx="14" fill="#fff0e4" />
          <path d="M70 146 q13 20 26 0 q13 20 26 0 q13 20 26 0 q13 20 26 0 q13 20 26 0 q13 20 26 0 v-12 h-156z" fill="#d9c8f0" />
          <rect x="100" y="80" width="100" height="52" rx="12" fill="#fbd6bd" />
          <path d="M100 94 q10 16 20 0 q10 16 20 0 q10 16 20 0 q10 16 20 0 q10 16 20 0 v-10 h-100z" fill="#fff7ee" />
          {[60, 90, 120, 150, 180, 210, 240].map((x, i) => <circle key={x} cx={x} cy={235 + (i % 2) * 12} r="3" fill={['#e58aa6', '#d9b36c', '#b79ae0'][i % 3]} />)}
          <path d="M135 168 l5 6 7-8 7 8 7-8 7 8 5-6" stroke="#d9b36c" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          {candles.map((x, i) => (
            <g key={x}>
              <rect x={x - 4} y="52" width="8" height="30" rx="2" fill={i % 2 ? '#e58aa6' : '#b79ae0'} />
              <path d={`M${x - 4} 60 l8 5 M${x - 4} 70 l8 5`} stroke="#fff" strokeWidth="2" opacity=".7" />
              <rect x={x - .6} y="46" width="1.2" height="7" fill="#6b4a3a" />
              <g className={`flame ${lit ? '' : 'out'}`} style={{ animationDelay: `${i * 0.13}s` }}>
                <ellipse cx={x} cy="36" rx="6" ry="11" fill="url(#fl)" />
              </g>
              {!lit && <circle className="smoke" cx={x} cy="42" r="4" fill="#9a8a95" style={{ animationDelay: `${i * 0.3}s` }} />}
            </g>
          ))}
        </svg>
      </motion.button>
      <div className="h-14 mt-2 text-center">
        <AnimatePresence mode="wait">
          <motion.p key={lit ? 'a' : 'b'} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className={lit ? 'text-ink/70' : 'font-script text-4xl gold-text'}>
            {lit ? reveal.cakeHint : reveal.wishMessage}
          </motion.p>
        </AnimatePresence>
        {!lit && <p className="text-sm text-ink/50">{reveal.relightHint}</p>}
      </div>
    </div>
  )
}
