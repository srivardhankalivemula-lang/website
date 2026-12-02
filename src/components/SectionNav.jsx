import { useEffect, useState } from 'react'
import { birthdayData } from '../data/birthdayData'

export const scrollToId = id => {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

const ids = ['top', 'gallery', 'letter', 'gift', 'wish', 'finale']
const keys = ['home', 'gallery', 'letter', 'gift', 'wish', 'finale']

// Slim dot rail on the right edge. Labels show on hover/focus (desktop); on phones it stays as quiet dots.
export default function SectionNav() {
  const [active, setActive] = useState('top')
  const { nav } = birthdayData
  useEffect(() => {
    const els = ids.map(id => document.getElementById(id)).filter(Boolean)
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-45% 0px -45% 0px' })
    els.forEach(e => io.observe(e))
    return () => io.disconnect()
  }, [])
  return (
    <nav aria-label="Sections" className="fixed z-50 right-1 sm:right-3 top-1/2 -translate-y-1/2 flex flex-col">
      {ids.map((id, i) => (
        <button key={id} onClick={() => scrollToId(id)} aria-label={`Go to ${nav[keys[i]]}`} aria-current={active === id ? 'true' : undefined}
          className="group relative flex items-center justify-end w-9 h-9 sm:w-8 sm:h-8 bg-transparent border-0 cursor-pointer">
          <span className="pointer-events-none absolute right-9 whitespace-nowrap rounded-full glass px-3 py-1 text-xs text-ink opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 transition max-sm:hidden">{nav[keys[i]]}</span>
          <span className={`block rounded-full transition-all duration-300 mr-3 ${active === id ? 'w-2.5 h-2.5 bg-rose shadow-[0_0_0_4px_rgba(229,138,166,.25)]' : 'w-2 h-2 bg-ink/30 group-hover:bg-ink/60'}`} />
        </button>
      ))}
    </nav>
  )
}
