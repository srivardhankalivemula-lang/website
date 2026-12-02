import { useEffect, useState } from 'react'
import { ImageIcon } from 'lucide-react'
import { reportMissing } from '../lib/assets'

export default function PhotoImg({ photo, className = '' }) {
  const [bad, setBad] = useState(false)
  const file = (photo.src || '').split('/').pop() || 'photo.jpg'
  const missing = !photo.src || bad
  useEffect(() => { if (missing) reportMissing('photo', file) }, [missing, file])
  // Clearly-labelled placeholder: never passes itself off as a real photo.
  if (missing) return (
    <div className={`${className} relative grid place-items-center text-center p-4 text-ink/60 border border-dashed border-rose/60`} style={{ background: 'linear-gradient(135deg,#fde3ea,#e6dbf8)' }}>
      <span className="absolute top-2 left-2 rounded-full bg-ink/80 text-cream text-[10px] tracking-widest px-2 py-0.5">PLACEHOLDER</span>
      <div><ImageIcon className="mx-auto mb-2" /><p className="text-sm">Add <b>{file}</b><br />to public/assets/photos/</p></div>
    </div>
  )
  return <img src={photo.src} alt={photo.caption} loading="lazy" decoding="async" draggable={false} onError={() => setBad(true)} className={className} />
}
