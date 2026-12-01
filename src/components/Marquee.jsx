import { useRef } from 'react'
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion'

const wrap = (min, max, v) => {
  const r = max - min
  return ((((v - min) % r) + r) % r) + min
}

/** One endless row of text. Scroll speed pushes it faster; scrolling up reverses it. */
function Row({ items, speed, outline }) {
  const x = useMotionValue(0)
  const { scrollY } = useScroll()
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 })
  const boost = useTransform(velocity, [-2000, 0, 2000], [-5, 0, 5], { clamp: false })
  const dir = useRef(1)
  const pos = useTransform(x, (v) => `${wrap(-50, 0, v)}%`)

  useAnimationFrame((_, delta) => {
    const b = boost.get()
    if (b < 0) dir.current = -1
    else if (b > 0) dir.current = 1
    x.set(x.get() + dir.current * speed * (delta / 1000) * (1 + Math.abs(b)))
  })

  const content = items.map((t, i) => (
    <span key={i} className="marquee__item">
      {t}
      <i>✦</i>
    </span>
  ))
  return (
    <div className={`marquee__row ${outline ? 'marquee__row--outline' : ''}`}>
      <motion.div className="marquee__track" style={{ x: pos }}>
        {content}
        {content}
      </motion.div>
    </div>
  )
}

export default function Marquee({ top, bottom }) {
  return (
    <div className="marquee" aria-hidden>
      <Row items={top} speed={-2.2} />
      {bottom && <Row items={bottom} speed={2.2} outline />}
    </div>
  )
}
