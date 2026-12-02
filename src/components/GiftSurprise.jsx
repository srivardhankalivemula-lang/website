import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { motion, AnimatePresence } from 'framer-motion'
import { Gift } from 'lucide-react'
import ScrollCue from './ScrollCue'
import { confetti } from '../lib/confetti'
import { birthdayData } from '../data/birthdayData'

export default function GiftSurprise() {
  const { gift, name, animation } = birthdayData
  const mount = useRef(null), openRef = useRef(false)
  const [opened, setOpened] = useState(false)
  const [noGL, setNoGL] = useState(false)

  useEffect(() => {
    const el = mount.current
    let renderer
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true }) } catch { setNoGL(true); return }
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); el.appendChild(renderer.domElement)
    const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(38, 1, 0.1, 100); cam.position.set(0, 1.2, 10.5); cam.lookAt(0, 0.35, 0)  // aim at the box (was never aimed -> box cropped)
    scene.add(new THREE.AmbientLight(0xffffff, 1.1))
    const dl = new THREE.DirectionalLight(0xfff0e0, 2); dl.position.set(3, 6, 5); scene.add(dl)
    const pl = new THREE.PointLight(0xffc6d9, 25, 20); pl.position.set(-4, 2, 4); scene.add(pl)
    const inner = new THREE.PointLight(0xffe2a0, 0, 12); inner.position.set(0, 0.2, 0); scene.add(inner)
    const pink = new THREE.MeshStandardMaterial({ color: 0xf2a0b9, roughness: 0.4, metalness: 0.1 })
    const lavender = new THREE.MeshStandardMaterial({ color: 0xcdb8ee, roughness: 0.4 })
    const gold = new THREE.MeshStandardMaterial({ color: 0xe6c27a, roughness: 0.25, metalness: 0.85, emissive: 0x7a5410, emissiveIntensity: 0.6 })
    const g = new THREE.Group(); scene.add(g)
    const box = (w, h, d, m, x, y, z, p = g) => { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); p.add(b); return b }
    box(2.6, 1.9, 2.6, pink, 0, -0.65, 0); box(0.45, 1.92, 2.62, gold, 0, -0.65, 0); box(2.62, 1.92, 0.45, gold, 0, -0.65, 0)
    const glowMat = new THREE.MeshBasicMaterial({ color: 0xfff1c4 }); const glow = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 2.3), glowMat)
    glow.rotation.x = -Math.PI / 2; glow.position.y = 0.28; g.add(glow)
    const lid = new THREE.Group(); lid.position.y = 0.3; g.add(lid)
    box(2.9, 0.55, 2.9, lavender, 0, 0.27, 0, lid); box(0.45, 0.57, 2.92, gold, 0, 0.27, 0, lid); box(2.92, 0.57, 0.45, gold, 0, 0.27, 0, lid)
    ;[-1, 1].forEach(s => { const t = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.11, 14, 32), gold); t.position.set(s * 0.42, 0.82, 0); t.rotation.set(0.3, s * 0.5, s * 0.9); lid.add(t) })
    // NOTE: Mesh.position is read-only in modern three.js - use .position.set(), never Object.assign({ position })
    const knot = new THREE.Mesh(new THREE.SphereGeometry(0.2, 20, 20), gold); knot.position.set(0, 0.74, 0); lid.add(knot)
    const N = 160, pos = new Float32Array(N * 3), vel = []
    for (let i = 0; i < N; i++) { pos.set([0, 0.3, 0], i * 3); vel.push(new THREE.Vector3((Math.random() - 0.5) * 0.12, 0.08 + Math.random() * 0.16, (Math.random() - 0.5) * 0.12)) }
    const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pos, 3))
    const pm = new THREE.PointsMaterial({ color: 0xffd98a, size: 0.12, transparent: true, opacity: 0 }); scene.add(new THREE.Points(pg, pm))
    const sp = new Float32Array(120 * 3).map(() => (Math.random() - 0.5) * 14)
    const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(sp, 3))
    const sm = new THREE.PointsMaterial({ color: 0xe6c27a, size: 0.06, transparent: true, opacity: 0.8 }); const stars = new THREE.Points(sg, sm); scene.add(stars)

    const mouse = { x: 0, y: 0 }, onMove = e => { const r = el.getBoundingClientRect(); mouse.x = ((e.clientX - r.left) / r.width - 0.5) * 2; mouse.y = ((e.clientY - r.top) / r.height - 0.5) * 2 }
    addEventListener('pointermove', onMove)
    const resize = () => { const w = el.clientWidth, h = el.clientHeight; renderer.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix() }
    const ro = new ResizeObserver(resize); ro.observe(el); resize()
    let visible = true, raf = 0, t = 0, burst = 0
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf) loop() }); io.observe(el)
    const loop = () => {
      raf = 0; if (!visible) return
      t += 0.016
      g.position.y = reduce ? 0 : Math.sin(t * 1.5) * 0.18
      g.rotation.y += ((mouse.x * 0.7 + (reduce ? 0 : Math.sin(t * 0.6) * 0.15)) - g.rotation.y) * 0.06
      g.rotation.x += ((mouse.y * 0.25) - g.rotation.x) * 0.06
      stars.rotation.y += 0.0015; gold.emissiveIntensity = 0.5 + Math.sin(t * 3) * 0.2
      if (openRef.current) {
        burst++
        lid.position.y += (2.5 - lid.position.y) * 0.07; lid.rotation.z += (0.6 - lid.rotation.z) * 0.07; lid.position.x += (2.2 - lid.position.x) * 0.05
        inner.intensity += (30 - inner.intensity) * 0.08; pm.opacity = Math.min(1, burst / 10)
        for (let i = 0; i < N; i++) { pos[i * 3] += vel[i].x; pos[i * 3 + 1] += vel[i].y; pos[i * 3 + 2] += vel[i].z; vel[i].y -= 0.0016 }
        pg.attributes.position.needsUpdate = true
      }
      renderer.render(scene, cam); raf = requestAnimationFrame(loop)
    }
    loop()
    return () => {
      cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); removeEventListener('pointermove', onMove)
      scene.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.material) o.material.dispose() })
      renderer.dispose(); renderer.domElement.remove()
    }
  }, [])

  const open = () => {
    if (openRef.current) return
    openRef.current = true; setOpened(true)
    const r = mount.current.getBoundingClientRect(), x = (r.left + r.width / 2) / innerWidth, y = (r.top + r.height * 0.45) / innerHeight
    confetti({ x, y, count: animation.confettiCount * 2, power: 1.4 }); setTimeout(() => confetti({ x, y, count: animation.confettiCount }), 500)
  }

  return (
    <section id="gift" className="px-4 py-24 sm:py-32 flex flex-col items-center text-center">
      <motion.h2 className="font-script text-[clamp(3rem,10vw,6rem)] gold-text leading-none" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9 }}>{gift.heading}</motion.h2>
      <div className="relative w-full max-w-xl mt-4">
        <div ref={mount} className="w-full h-[min(80vw,460px)] cursor-pointer touch-manipulation" onClick={open} role="button" tabIndex={0} aria-label="Open the gift"
          onKeyDown={e => (e.key === 'Enter' || e.key === ' ') && open()} />
        {noGL && !opened && <button className="btn absolute inset-0 m-auto w-fit h-fit" onClick={open}><Gift size={18} /> Open gift</button>}
      </div>
      {!opened && <p className="text-ink/70 mt-1 animate-pulse">{gift.hint}</p>}
      <AnimatePresence>
        {opened && (
          <motion.div className="glass rounded-[28px] px-8 py-10 max-w-lg mt-2" initial={{ opacity: 0, y: 40, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: 0.9, type: 'spring', damping: 18 }}>
            <h3 className="font-script text-5xl text-rose">{gift.title}{name ? `, ${name}` : ''}</h3>
            <div className="mt-4 space-y-3 text-lg">
              {gift.messages.map((m, i) => <motion.p key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.5 + i * 0.7 }}>{m}</motion.p>)}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <ScrollCue to="wish" label={birthdayData.nav.cueWish} />
    </section>
  )
}
