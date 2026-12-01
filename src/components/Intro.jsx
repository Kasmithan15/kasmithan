import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

/** Opening screen: gold monogram, name and a 0→100 counter, then the curtain lifts. */
export default function Intro({ onDone }) {
  const [p, setP] = useState(0)
  const done = useRef(onDone)
  done.current = onDone

  useEffect(() => {
    let raf
    const start = performance.now()
    const dur = 2000
    const tick = (t) => {
      const k = Math.min(1, (t - start) / dur)
      setP(Math.round((1 - Math.pow(1 - k, 3)) * 100))
      if (k < 1) raf = requestAnimationFrame(tick)
      else timer = setTimeout(() => done.current(), 250)
    }
    let timer
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(timer)
    }
  }, [])

  return (
    <motion.div
      className="intro"
      exit={{ y: '-100%' }}
      transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
    >
      <motion.div
        className="intro__mark"
        initial={{ opacity: 0, scale: 0.6, rotateY: -90 }}
        animate={{ opacity: 1, scale: 1, rotateY: 0 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
      >
        K
      </motion.div>
      <div className="intro__name">
        {'KASMITHAN'.split('').map((c, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + i * 0.06, duration: 0.6 }}
          >
            {c}
          </motion.span>
        ))}
      </div>
      <div className="intro__bar">
        <span style={{ transform: `scaleX(${p / 100})` }} />
      </div>
      <div className="intro__pct">{String(p).padStart(3, '0')}</div>
    </motion.div>
  )
}
