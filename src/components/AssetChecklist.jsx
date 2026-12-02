import { useState, useSyncExternalStore } from 'react'
import { subscribeAssets, getMissingAssets } from '../lib/assets'

// Setup helper, NOT part of the surprise: only visible in `npm run dev` or when the URL has ?setup.
// Lists exactly which photo/music files the site tried to load and could not find.
const show = import.meta.env.DEV || new URLSearchParams(location.search).has('setup')
export default function AssetChecklist() {
  const missing = useSyncExternalStore(subscribeAssets, getMissingAssets)
  const [open, setOpen] = useState(false)
  if (!show || !missing.length) return null
  return (
    <div className="fixed z-[65] left-3 bottom-3 max-w-[85vw] text-xs">
      <button onClick={() => setOpen(o => !o)} className="rounded-full bg-ink text-cream px-3 py-1.5 shadow-lg border-0 cursor-pointer">
        ⚠ {missing.length} asset{missing.length > 1 ? 's' : ''} missing (setup) {open ? '▾' : '▸'}
      </button>
      {open && (
        <ul className="mt-2 rounded-xl bg-ink/95 text-cream p-3 space-y-1 shadow-xl">
          {missing.map(m => <li key={m.kind + m.file}><b>{m.kind}</b>: {m.file}</li>)}
          <li className="opacity-60 pt-1">This box is hidden in the production build unless the URL has ?setup</li>
        </ul>
      )}
    </div>
  )
}
