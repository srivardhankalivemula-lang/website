import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import BirthdayCake from './BirthdayCake'
import { scrollToId } from './SectionNav'
import { confetti } from '../lib/confetti'
import { birthdayData } from '../data/birthdayData'
gsap.registerPlugin(ScrollTrigger)

const balloons = [['8%', '#f7b8c8', 0, 19], ['20%', '#d9c8f0', 4, 23], ['34%', '#fbd6bd', 9, 17], ['66%', '#e6c27a', 2, 21], ['80%', '#e58aa6', 7, 18], ['92%', '#d9c8f0', 12, 24]]

export default function BirthdayReveal() {
  const { reveal, name, animation } = birthdayData
  const root = useRef(null)
  useEffect(() => {
    const t = [300, 900, 1500].map((d, i) => setTimeout(() => confetti({ x: [0.2, 0.8, 0.5][i], y: 0.35, count: animation.confettiCount }), d))
    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-speed]').forEach(el =>
        gsap.to(el, { y: () => -parseFloat(el.dataset.speed) * 220, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } }))
    }, root)
    return () => { t.forEach(clearTimeout); ctx.revert() }
  }, [])
  return (
    <section id="top" ref={root} className="min-h-screen overflow-hidden flex flex-col items-center justify-center px-4 pt-20 pb-10 text-center">
      <div className="blob w-[55vmax] h-[55vmax] bg-blush -top-1/3 left-0" />
      <div className="blob w-[40vmax] h-[40vmax] bg-lavender bottom-0 right-0" style={{ animationDelay: '-7s' }} />
      {balloons.map(([l, c, d, dur], i) => (
        <div key={i} className="balloon" style={{ left: l, background: `radial-gradient(circle at 30% 30%, #fff8, ${c} 55%)`, '--delay': `-${d}s`, '--d': `${dur}s` }} />
      ))}
      <svg className="absolute inset-x-0 top-10 w-full h-40 pointer-events-none" viewBox="0 0 1000 160" preserveAspectRatio="none" aria-hidden>
        <defs><linearGradient id="rb"><stop offset="0" stopColor="#d9b36c" /><stop offset=".5" stopColor="#f3e2b5" /><stop offset="1" stopColor="#e58aa6" /></linearGradient></defs>
        <motion.path d="M-10 40 C 200 160, 400 -40, 600 70 S 900 130, 1010 30" stroke="url(#rb)" strokeWidth="5" fill="none" strokeLinecap="round"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2.4, ease: 'easeInOut' }} />
        <motion.path d="M-10 90 C 250 10, 450 180, 700 60 S 920 20, 1010 110" stroke="url(#rb)" strokeWidth="3" fill="none" strokeLinecap="round" opacity=".7"
          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2.8, delay: 0.3, ease: 'easeInOut' }} />
      </svg>
      <div data-speed="0.25" className="relative z-10">
        <h1 className="font-display font-bold leading-[.95] gold-text text-[clamp(3.2rem,15vw,10rem)]" aria-label={reveal.heading.join(' ')}>
          {reveal.heading.map((word, wi) => (
            <span key={wi} className="block">
              {[...word].map((ch, i) => (
                <motion.span key={i} className="inline-block" aria-hidden
                  initial={{ opacity: 0, y: 80, rotateX: -80 }} animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  transition={{ delay: 0.2 + (wi * 5 + i) * animation.letterSpeed * 0.6, type: 'spring', stiffness: 90, damping: 14 }}>{ch}</motion.span>
              ))}
            </span>
          ))}
        </h1>
        {name && <motion.p className="font-script text-[clamp(2.5rem,9vw,5.5rem)] text-rose -mt-1" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6, duration: 1 }}>{name}</motion.p>}
        <motion.p className="mt-4 mx-auto max-w-md text-ink/70 text-lg" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2, duration: 1 }}>{reveal.subtitle}</motion.p>
      </div>
      <div data-speed="0.08" className="relative z-10 mt-6"><BirthdayCake /></div>
      <a href="#gallery" onClick={e => { e.preventDefault(); scrollToId('gallery') }} className="relative z-10 mt-2 text-ink/70 flex flex-col items-center text-sm uppercase tracking-[.2em]">{reveal.scrollHint}<ChevronDown className="bob" /></a>
    </section>
  )
}
