import { useEffect, useRef } from 'react'
import { birthdayData } from '../data/birthdayData'

// Canvas of drifting petals, glowing stars and hearts. Scales down on weak devices / reduced motion.
export default function ParticleBackground({ intensity = 1, className = 'fixed inset-0 z-0' }) {
  const ref = useRef(null)
  useEffect(() => {
    const c = ref.current, ctx = c.getContext('2d')
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const low = innerWidth < 700 || (navigator.hardwareConcurrency || 8) <= 4
    const dpr = Math.min(devicePixelRatio || 1, 2)
    let w = 0, h = 0, raf, t = 0, visible = true
    const resize = () => { w = c.clientWidth; h = c.clientHeight; c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0) }
    resize(); addEventListener('resize', resize)
    const n = Math.round(birthdayData.animation.particleCount * intensity * (low ? 0.5 : 1) * (reduce ? 0.3 : 1))
    const cols = ['#f7b8c8', '#e58aa6', '#d9c8f0', '#fbd6bd', '#e6c27a', '#fff4e6']
    const kinds = ['petal', 'petal', 'star', 'heart']
    const ps = Array.from({ length: n }, (_, i) => ({ x: Math.random() * w, y: Math.random() * h, r: 3 + Math.random() * 7,
      vy: 0.25 + Math.random() * 0.7, vx: (Math.random() - 0.5) * 0.4, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.03,
      ph: Math.random() * 6, col: cols[i % cols.length], kind: kinds[i % 4] }))
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf) draw() })
    io.observe(c)
    const draw = () => {
      raf = 0; if (!visible) return
      t++; ctx.clearRect(0, 0, w, h)
      for (const p of ps) {
        if (!reduce) { p.y += p.vy; p.x += p.vx + Math.sin(t * 0.01 + p.ph) * 0.4; p.rot += p.vr }
        if (p.y > h + 20) { p.y = -20; p.x = Math.random() * w }
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.fillStyle = p.col
        ctx.globalAlpha = 0.55 + 0.35 * Math.sin(t * 0.03 + p.ph)
        if (p.kind === 'petal') { ctx.beginPath(); ctx.ellipse(0, 0, p.r, p.r * 0.55, 0, 0, 7); ctx.fill() }
        else if (p.kind === 'star') { ctx.shadowColor = p.col; ctx.shadowBlur = 12; ctx.beginPath(); ctx.arc(0, 0, p.r * 0.32, 0, 7); ctx.fill() }
        else { ctx.font = `${p.r * 2.2}px serif`; ctx.fillText('♥', 0, 0) }
        ctx.restore()
      }
      raf = requestAnimationFrame(draw)
    }
    draw()
    return () => { cancelAnimationFrame(raf); io.disconnect(); removeEventListener('resize', resize) }
  }, [intensity])
  return <canvas ref={ref} className={`${className} w-full h-full pointer-events-none`} aria-hidden="true" />
}
