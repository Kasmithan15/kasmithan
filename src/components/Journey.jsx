import { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { journey } from '../data.js'
import { SectionLabel, GoldTitle, Scene } from './ui.jsx'

export default function Journey() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const fill = useSpring(scrollYProgress, { stiffness: 80, damping: 25 })
  const head = useTransform(fill, (v) => `${v * 100}%`)

  return (
    <Scene className="section journey" id="journey">
      <SectionLabel index="04">Journey</SectionLabel>
      <GoldTitle lines={['The path', 'so far.']} />

      <div className="timeline" ref={ref}>
        <div className="timeline__track">
          <motion.div className="timeline__fill" style={{ scaleY: fill }} />
          <motion.span className="timeline__head" style={{ top: head }} />
        </div>
        {journey.map((j, i) => (
          <motion.div
            className="tl-item"
            key={i}
            initial={{ opacity: 0, x: 60, filter: 'blur(12px)', skewX: -6 }}
            whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)', skewX: 0 }}
            viewport={{ once: true, margin: '-120px' }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="tl-item__date">{j.date}</span>
            <motion.span
              className="tl-item__dot"
              initial={{ scale: 0.7, opacity: 0.55 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ margin: '-45% 0px -45% 0px' }}
            />
            <div className="tl-item__body">
              <h3>{j.title}</h3>
              <p className="tl-item__org">{j.org}</p>
              <p>{j.text}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </Scene>
  )
}
