import { AnimatePresence, motion } from 'framer-motion'
import { Heart } from 'lucide-react'

// Loading screen + cinematic circular wipe between scenes.
export default function TransitionManager({ loading, wipe }) {
  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div key="load" className="fixed inset-0 z-[100] grid place-items-center bg-cream"
            exit={{ opacity: 0, transition: { duration: 0.8 } }}>
            <div className="text-center">
              <Heart className="heart-pulse mx-auto text-rose" fill="currentColor" size={44} />
              <p className="font-script text-3xl text-ink/70 mt-3">wrapping your surprise...</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {wipe && (
          <motion.div key="wipe" className="fixed inset-0 z-[99] pointer-events-none"
            initial={{ clipPath: 'circle(0% at 50% 60%)' }}
            animate={{ clipPath: 'circle(150% at 50% 60%)', transition: { duration: 0.9, ease: [0.7, 0, 0.2, 1] } }}
            exit={{ opacity: 0, transition: { duration: 0.8 } }}
            style={{ background: 'radial-gradient(circle at 50% 60%, #fff7ee, #f7c6d3 55%, #d9c8f0)' }} />
        )}
      </AnimatePresence>
    </>
  )
}
