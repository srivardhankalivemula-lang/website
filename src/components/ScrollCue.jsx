import { ChevronDown } from 'lucide-react'
import { birthdayData } from '../data/birthdayData'
import { scrollToId } from './SectionNav'

// Small "keep scrolling" prompt placed at the bottom of a section, pointing at the next one.
export default function ScrollCue({ to, label }) {
  return (
    <a href={`#${to}`} onClick={e => { e.preventDefault(); scrollToId(to) }}
      className="mt-14 mx-auto flex flex-col items-center gap-0.5 text-ink/60 hover:text-ink transition-colors text-sm">
      <span className="uppercase tracking-[.2em] text-[11px]">{birthdayData.nav.cueLabel}</span>
      <span className="font-script text-2xl text-rose leading-none">{label}</span>
      <ChevronDown className="bob" size={22} />
    </a>
  )
}
