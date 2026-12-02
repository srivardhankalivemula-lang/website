let c, ctx, parts = [], raf = 0
const cols = ['#f7b8c8', '#e58aa6', '#d9c8f0', '#fbd6bd', '#e6c27a', '#fff7ee', '#ffffff']
function ensure() {
  if (c) return
  c = document.createElement('canvas')
  Object.assign(c.style, { position: 'fixed', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 90 })
  document.body.appendChild(c); ctx = c.getContext('2d'); size(); addEventListener('resize', size)
}
function size() { c.width = innerWidth; c.height = innerHeight }
export function confetti({ x = 0.5, y = 0.5, count = 120, power = 1 } = {}) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) count = Math.round(count / 4)
  if (innerWidth < 700) count = Math.round(count * 0.6)
  ensure()
  for (let i = 0; i < count; i++) {
    const a = Math.random() * Math.PI * 2, s = (3 + Math.random() * 11) * power
    parts.push({ x: x * innerWidth, y: y * innerHeight, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 5,
      w: 5 + Math.random() * 7, h: 3 + Math.random() * 5, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4,
      col: cols[(Math.random() * cols.length) | 0], life: 1, heart: Math.random() < 0.18 })
  }
  if (!raf) loop()
}
function loop() {
  ctx.clearRect(0, 0, c.width, c.height)
  parts = parts.filter(p => p.life > 0 && p.y < innerHeight + 30)
  for (const p of parts) {
    p.vy += 0.22; p.vx *= 0.985; p.vy *= 0.99; p.x += p.vx; p.y += p.vy; p.r += p.vr; p.life -= 0.006
    ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.globalAlpha = Math.min(1, p.life * 2); ctx.fillStyle = p.col
    if (p.heart) { ctx.font = `${p.w * 2}px serif`; ctx.fillText('♥', 0, 0) } else ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h)
    ctx.restore()
  }
  if (parts.length) raf = requestAnimationFrame(loop); else { raf = 0; ctx.clearRect(0, 0, c.width, c.height) }
}
