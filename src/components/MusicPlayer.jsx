import { useEffect, useState } from 'react'
import { Music, VolumeX } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { birthdayData } from '../data/birthdayData'

export default function MusicPlayer({ audio }) {
  const { playing, missing, toggle } = audio
  const [note, setNote] = useState(false)
  useEffect(() => { if (!note) return; const t = setTimeout(() => setNote(false), 4500); return () => clearTimeout(t) }, [note])
  const onClick = () => { if (missing) setNote(true); else toggle() }
  return (
    <>
      <motion.button onClick={onClick} whileTap={{ scale: 0.9 }} whileHover={{ scale: 1.08 }}
        aria-label={missing ? 'Music unavailable - file missing' : playing ? 'Mute music' : 'Play music'}
        title={missing ? birthdayData.nav.musicMissing : playing ? 'Mute music' : 'Play music'}
        className="glass fixed z-[60] right-4 top-4 w-12 h-12 rounded-full grid place-items-center text-ink cursor-pointer"
        style={{ top: 'max(1rem, env(safe-area-inset-top))' }}>
        {playing ? <Music size={20} className="bob" /> : <VolumeX size={20} />}
        {missing && <span className="absolute -bottom-1 -right-1 w-3 h-3 rounded-full bg-rose" />}
      </motion.button>
      <AnimatePresence>
        {note && (
          <motion.div role="status" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="glass fixed z-[60] right-4 rounded-2xl px-4 py-3 text-sm max-w-[260px] text-ink" style={{ top: 'calc(max(1rem, env(safe-area-inset-top)) + 3.5rem)' }}>
            {birthdayData.nav.musicMissing}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
