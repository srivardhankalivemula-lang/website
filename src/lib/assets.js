// Tiny store that remembers which asset files could not be loaded, so the UI can say so clearly.
// Photos report from <PhotoImg>, music reports from useAudio. Nothing here fakes or replaces assets.
const missing = new Map() // key -> { kind, file }
const subs = new Set()
let snapshot = []
export function reportMissing(kind, file) {
  const key = kind + ':' + file
  if (missing.has(key)) return
  missing.set(key, { kind, file })
  snapshot = [...missing.values()]
  if (import.meta.env.DEV) console.warn(`[assets] Missing ${kind}: ${file}`)
  subs.forEach(f => f())
}
export const subscribeAssets = f => { subs.add(f); return () => subs.delete(f) }
export const getMissingAssets = () => snapshot
