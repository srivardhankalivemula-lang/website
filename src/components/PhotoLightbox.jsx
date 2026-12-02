import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'
import PhotoImg from './PhotoImg'

export default function PhotoLightbox({ photos, index, onClose, onNav }) {
  const open = index !== null
  useEffect(() => {
    if (!open) return
    const k = e => { if (e.key === 'Escape') onClose(); if (e.key === 'ArrowRight') onNav(1); if (e.key === 'ArrowLeft') onNav(-1) }
    addEventListener('keydown', k); document.body.style.overflow = 'hidden'
    return () => { removeEventListener('keydown', k); document.body.style.overflow = '' }
  }, [open, index])
  const p = open ? photos[index] : null
  // Portal to <body>: inside <section> (z-index:1) the lightbox was trapped below the music button and nav.
  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[70] grid place-items-center p-4 bg-ink/60 backdrop-blur-md" role="dialog" aria-modal="true"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <div className="relative w-full max-w-lg" onClick={e => e.stopPropagation()}>
            <motion.div layoutId={`photo-${index}`} className="bg-cream p-3 pb-5 rounded-md shadow-2xl" style={{ boxShadow: '0 0 60px rgba(230,194,122,.5)' }}>
              <PhotoImg photo={p} className="w-full max-h-[60vh] aspect-square object-cover rounded-sm" />
              <motion.div key={index} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="text-center mt-4 px-2">
                <p className="font-hand text-3xl text-ink">{p.caption}</p>
                {p.memory && <p className="text-ink/70 mt-1 text-sm">{p.memory}</p>}
              </motion.div>
            </motion.div>
            <button onClick={onClose} aria-label="Close" className="glass absolute -top-3 -right-3 w-10 h-10 rounded-full grid place-items-center"><X size={18} /></button>
            {photos.length > 1 && <>
              <button onClick={() => onNav(-1)} aria-label="Previous photo" className="glass absolute top-1/2 -left-3 sm:-left-14 w-11 h-11 rounded-full grid place-items-center"><ChevronLeft /></button>
              <button onClick={() => onNav(1)} aria-label="Next photo" className="glass absolute top-1/2 -right-3 sm:-right-14 w-11 h-11 rounded-full grid place-items-center"><ChevronRight /></button>
            </>}
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  )
}
