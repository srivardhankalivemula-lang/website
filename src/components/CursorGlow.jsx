import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function CursorGlow() {
  const [on, setOn] = useState(false)
  const x = useMotionValue(-200), y = useMotionValue(-200)
  const sx = useSpring(x, { stiffness: 120, damping: 20 }), sy = useSpring(y, { stiffness: 120, damping: 20 })
  useEffect(() => {
    if (!matchMedia('(pointer: fine)').matches) return
    setOn(true)
    const m = e => { x.set(e.clientX - 160); y.set(e.clientY - 160) }
    addEventListener('pointermove', m); return () => removeEventListener('pointermove', m)
  }, [])
  if (!on) return null
  return <motion.div aria-hidden className="fixed top-0 left-0 w-80 h-80 rounded-full pointer-events-none z-[2]"
    style={{ x: sx, y: sy, background: 'radial-gradient(circle, rgba(255,214,190,.55), transparent 65%)', mixBlendMode: 'soft-light' }} />
}
