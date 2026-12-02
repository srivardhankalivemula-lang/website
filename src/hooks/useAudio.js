import { useCallback, useEffect, useRef, useState } from 'react'
import { birthdayData } from '../data/birthdayData'
import { reportMissing } from '../lib/assets'

// One persistent <audio>: fades in/out, never restarts between scenes, survives missing files.
export default function useAudio() {
  const el = useRef(null), fade = useRef(null), userPaused = useRef(false)
  const [playing, setPlaying] = useState(false)
  const [missing, setMissing] = useState(false)
  const { src, volume, fadeMs } = birthdayData.music

  const ramp = useCallback((to, done) => {
    clearInterval(fade.current)
    const a = el.current; if (!a) return
    const from = a.volume, steps = 30; let i = 0
    fade.current = setInterval(() => {
      i++; a.volume = Math.max(0, Math.min(1, from + (to - from) * (i / steps)))
      if (i >= steps) { clearInterval(fade.current); done && done() }
    }, fadeMs / steps)
  }, [fadeMs])

  const play = useCallback(async (manual = false) => {
    const a = el.current; if (!a || !src) return
    if (manual === true) userPaused.current = false
    if (userPaused.current) return
    try { await a.play(); setPlaying(true); ramp(volume) }
    catch (e) { if (e && e.name === 'NotSupportedError') { setMissing(true); reportMissing('music', src.split('/').pop()) } setPlaying(false) }
  }, [ramp, src, volume])

  const pause = useCallback(() => {
    userPaused.current = true; setPlaying(false)
    ramp(0, () => el.current && el.current.pause())
  }, [ramp])

  useEffect(() => {
    const a = new Audio(); a.loop = true; a.preload = 'auto'; a.volume = 0
    a.addEventListener('error', () => { setMissing(true); reportMissing('music', src.split('/').pop()) })
    a.src = src; el.current = a
    const kick = () => play()           // autoplay blocked? start on first interaction
    const evs = ['pointerdown', 'keydown', 'touchstart']
    evs.forEach(e => addEventListener(e, kick, { once: true }))
    play()
    return () => { evs.forEach(e => removeEventListener(e, kick)); clearInterval(fade.current); a.pause(); a.removeAttribute('src') }
  }, [])

  const toggle = useCallback(() => (playing ? pause() : play(true)), [playing, pause, play])
  return { playing, missing, play, pause, toggle }
}
