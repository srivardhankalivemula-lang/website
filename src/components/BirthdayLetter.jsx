import { motion } from 'framer-motion'
import ScrollCue from './ScrollCue'
import { birthdayData } from '../data/birthdayData'

export default function BirthdayLetter() {
  const { letter, name } = birthdayData
  const paras = letter.body.split(/\n\s*\n/)
  const parent = { hidden: {}, show: { transition: { staggerChildren: 0.025 } } }
  const word = { hidden: { opacity: 0, y: 8, filter: 'blur(6px)' }, show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.5 } } }
  return (
    <section id="letter" className="px-4 py-24 sm:py-32 flex flex-col items-center">
      <motion.h2 className="font-script text-[clamp(2.4rem,8vw,5rem)] text-rose text-center leading-tight mb-10" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1 }}>{letter.heading}</motion.h2>
      <motion.article className="glass relative w-full max-w-2xl rounded-[28px] px-6 sm:px-14 py-12" initial={{ rotate: -1.2, opacity: 0 }} whileInView={{ rotate: -0.6, opacity: 1 }} viewport={{ once: true, margin: '-10%' }} transition={{ duration: 1 }}
        style={{ backgroundImage: 'repeating-linear-gradient(transparent 0 37px, rgba(229,138,166,.18) 37px 38px)', backgroundColor: 'rgba(255,247,238,.7)' }}>
        <motion.div variants={parent} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }} className="font-hand text-[1.65rem] leading-[38px] text-ink">
          {name && <p className="mb-[38px]">{letter.greeting} {name},</p>}
          {paras.map((p, pi) => (
            <p key={pi} className="mb-[38px] last:mb-0">
              {p.split(/\s+/).map((w, i) => <motion.span key={i} variants={word} className="inline-block mr-[.3em]">{w}</motion.span>)}
            </p>
          ))}
          <motion.p variants={word} className="font-script text-4xl text-rose mt-[38px]">{letter.signature}</motion.p>
        </motion.div>
      </motion.article>
      <ScrollCue to="gift" label={birthdayData.nav.cueGift} />
    </section>
  )
}
