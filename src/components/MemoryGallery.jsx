import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import PhotoImg from './PhotoImg'
import PhotoLightbox from './PhotoLightbox'
import ScrollCue from './ScrollCue'
import { birthdayData } from '../data/birthdayData'
gsap.registerPlugin(ScrollTrigger)

const rots = [-6, 4, -3, 7, -5, 3, -7, 5]
function Polaroid({ photo, i, onOpen }) {
  const rx = useSpring(useMotionValue(0), { stiffness: 150, damping: 15 }), ry = useSpring(useMotionValue(0), { stiffness: 150, damping: 15 })
  const move = e => { const r = e.currentTarget.getBoundingClientRect(); ry.set(((e.clientX - r.left) / r.width - 0.5) * 22); rx.set(-((e.clientY - r.top) / r.height - 0.5) * 22) }
  const leave = () => { rx.set(0); ry.set(0) }
  return (
    <div className="polaroid" data-r={rots[i % rots.length]} style={{ marginTop: i % 2 ? '2.5rem' : 0 }}>
      <motion.button onClick={() => onOpen(i)} onMouseMove={move} onMouseLeave={leave} whileHover={{ scale: 1.06, zIndex: 5 }} whileTap={{ scale: 0.97 }}
        aria-label={`Open photo: ${photo.caption}`}
        className="block bg-cream p-3 pb-4 rounded-sm border-0 cursor-pointer w-[min(72vw,250px)] text-left"
        style={{ rotateX: rx, rotateY: ry, transformPerspective: 900, boxShadow: '0 18px 40px -12px rgba(120,60,90,.4), 0 0 0 1px rgba(217,179,108,.45), 0 0 24px rgba(230,194,122,.35)' }}>
        <motion.div layoutId={`photo-${i}`}><PhotoImg photo={photo} className="w-full aspect-square object-cover rounded-[2px]" /></motion.div>
        <p className="font-hand text-2xl text-ink text-center mt-3 leading-tight">{photo.caption}</p>
      </motion.button>
    </div>
  )
}

export default function MemoryGallery() {
  const { gallery } = birthdayData
  const photos = gallery.photos
  const [open, setOpen] = useState(null)
  const grid = useRef(null)
  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.polaroid').forEach((el, i) => {
        const r = parseFloat(el.dataset.r)
        if (reduce) return gsap.set(el, { rotate: r })
        gsap.fromTo(el, { y: 90, opacity: 0, rotate: r + 12, scale: 0.9 }, { y: 0, opacity: 1, rotate: r, scale: 1, duration: 1, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 90%', once: true } })
      })
    }, grid)
    return () => ctx.revert()
  }, [])
  return (
    <section id="gallery" className="px-4 py-24 sm:py-32 overflow-hidden">
      <div className="text-center mb-14">
        <motion.h2 className="font-script text-[clamp(3rem,10vw,6rem)] gold-text leading-none" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9 }}>{gallery.title}</motion.h2>
        <p className="text-ink/70 mt-3">{gallery.subtitle}</p>
      </div>
      <div ref={grid} className="max-w-5xl mx-auto flex flex-wrap justify-center gap-x-8 gap-y-12 sm:gap-x-12">
        {photos.map((p, i) => <Polaroid key={i} photo={p} i={i} onOpen={setOpen} />)}
      </div>
      <ScrollCue to="letter" label={birthdayData.nav.cueLetter} />
      <PhotoLightbox photos={photos} index={open} onClose={() => setOpen(null)} onNav={d => setOpen(o => (o + d + photos.length) % photos.length)} />
    </section>
  )
}
