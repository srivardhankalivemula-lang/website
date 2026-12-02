import { useEffect, useState } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Intro from './components/Intro'
import BirthdayReveal from './components/BirthdayReveal'
import MemoryGallery from './components/MemoryGallery'
import BirthdayLetter from './components/BirthdayLetter'
import GiftSurprise from './components/GiftSurprise'
import MakeAWish from './components/MakeAWish'
import FinalScene from './components/FinalScene'
import MusicPlayer from './components/MusicPlayer'
import ParticleBackground from './components/ParticleBackground'
import TransitionManager from './components/TransitionManager'
import CursorGlow from './components/CursorGlow'
import SectionNav from './components/SectionNav'
import SectionBoundary from './components/SectionBoundary'
import AssetChecklist from './components/AssetChecklist'
import useAudio from './hooks/useAudio'

export default function App() {
  const [scene, setScene] = useState('intro')
  const [run, setRun] = useState(0)
  const [wipe, setWipe] = useState(false)
  const [loading, setLoading] = useState(true)
  const audio = useAudio()

  useEffect(() => {
    // Short loader; never wait on slow/blocked Google Fonts for more than ~1.8s
    const fonts = document.fonts ? Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1800))]) : Promise.resolve()
    Promise.all([fonts, new Promise(r => setTimeout(r, 700))]).then(() => setLoading(false))
  }, [])

  // Layout shifts (fonts, images, lightbox) can leave ScrollTrigger start positions stale -> content stuck hidden. Keep them fresh.
  useEffect(() => {
    if (scene !== 'main') return
    let t
    const refresh = () => { clearTimeout(t); t = setTimeout(() => ScrollTrigger.refresh(), 150) }
    const ro = new ResizeObserver(refresh); ro.observe(document.body)
    document.fonts && document.fonts.ready.then(refresh)
    addEventListener('load', refresh)
    return () => { clearTimeout(t); ro.disconnect(); removeEventListener('load', refresh) }
  }, [scene, run])

  const go = next => {
    setWipe(true)
    setTimeout(() => { setScene(next); if (next === 'intro') setRun(r => r + 1); window.scrollTo(0, 0); setTimeout(() => ScrollTrigger.refresh(), 200) }, 900)
    setTimeout(() => setWipe(false), 1800)
  }

  return (
    <>
      <TransitionManager loading={loading} wipe={wipe} />
      <CursorGlow />
      <MusicPlayer audio={audio} />
      <AssetChecklist />
      {scene === 'intro' ? (
        !loading && <Intro key={run} onEnter={() => { audio.play(); go('main') }} />
      ) : (
        <main key={run}>
          <SectionBoundary name="Background"><ParticleBackground /></SectionBoundary>
          <SectionBoundary name="Birthday" id="top"><BirthdayReveal /></SectionBoundary>
          <SectionBoundary name="Gallery" id="gallery"><MemoryGallery /></SectionBoundary>
          <SectionBoundary name="Letter" id="letter"><BirthdayLetter /></SectionBoundary>
          <SectionBoundary name="Gift" id="gift"><GiftSurprise /></SectionBoundary>
          <SectionBoundary name="Wish" id="wish"><MakeAWish /></SectionBoundary>
          <SectionBoundary name="Finale" id="finale"><FinalScene onReplay={() => go('intro')} /></SectionBoundary>
          <SectionNav />
        </main>
      )}
    </>
  )
}
