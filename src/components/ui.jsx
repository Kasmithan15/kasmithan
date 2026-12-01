import { Fragment, useEffect, useRef, useState } from 'react'
import {
  motion,
  useInView,
  animate,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
  useMotionTemplate,
} from 'framer-motion'

const ease = [0.22, 1, 0.36, 1]
const finePointer = typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches

/**
 * Cinematic entrance: content arrives motion-blurred and tilted back in 3D,
 * then snaps sharp (the "lens focus" look from the reference reel).
 */
export function Reveal({ children, delay = 0, y = 50, className, as = 'div', from = {} }) {
  const M = motion[as]
  return (
    <M
      className={className}
      initial={{ opacity: 0, y, filter: 'blur(14px)', rotateX: 22, transformPerspective: 900, ...from }}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1, rotate: 0, rotateX: 0, rotateY: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 1.1, ease, delay }}
    >
      {children}
    </M>
  )
}

/** "01 / ABOUT ME" label with a drawn line. */
export function SectionLabel({ index, children }) {
  return (
    <Reveal className="section-label" y={16}>
      <span className="section-label__num">{index}</span>
      <span className="section-label__slash">/</span>
      <span>{children}</span>
      <motion.span
        className="section-label__line"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease, delay: 0.2 }}
      />
    </Reveal>
  )
}

/**
 * Big metallic condensed title, assembled letter by letter:
 * each character flips up out of the floor in 3D, blurred, then lands sharp.
 */
export function GoldTitle({ lines, className = '', as: Tag = 'h2', start = 0, play }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const show = play ?? inView
  let n = 0 // running character index, for a continuous stagger across lines
  return (
    <Tag ref={ref} className={`gold-title ${className}`} aria-label={lines.join(' ')}>
      {lines.map((line, li) => (
        <span className="gold-title__row" key={li} aria-hidden>
          {line.split(' ').map((word, wi, words) => (
            <Fragment key={wi}>
            <span className="gold-title__word">
              {[...word].map((ch, ci) => {
                const d = start + n++ * 0.028
                return (
                  <motion.span
                    key={ci}
                    className="gold-title__char"
                    initial={{ y: '90%', rotateX: -95, opacity: 0, filter: 'blur(10px)' }}
                    animate={show ? { y: '0%', rotateX: 0, opacity: 1, filter: 'blur(0px)' } : {}}
                    transition={{ duration: 1.1, ease, delay: d }}
                  >
                    {ch}
                  </motion.span>
                )
              })}
            </span>
            {/* the space lives between word boxes, where it can't collapse */}
            {wi < words.length - 1 && ' '}
            </Fragment>
          ))}
        </span>
      ))}
    </Tag>
  )
}

/**
 * A section that rises in on a tilted 3D plane (like the laptop angle in the
 * reference reel), flattens as it reaches you, then sinks back, blurs and dims
 * as it scrolls away.
 */
export function Scene({ children, className, id }) {
  const ref = useRef(null)
  const { scrollYProgress: enter } = useScroll({ target: ref, offset: ['start end', 'start 35%'] })
  const { scrollYProgress: exit } = useScroll({ target: ref, offset: ['end 75%', 'end start'] })

  const rotateX = useTransform(enter, [0, 1], [16, 0])
  const y = useTransform(enter, [0, 1], [120, 0])
  const scale = useTransform([enter, exit], ([a, b]) => (0.9 + 0.1 * a) * (1 - 0.06 * b))
  const opacity = useTransform([enter, exit], ([a, b]) => Math.min(0.25 + 0.75 * a, 1 - 0.85 * b))
  const blurPx = useTransform(exit, [0, 1], [0, 8])
  const filter = useMotionTemplate`blur(${blurPx}px)`

  return (
    <motion.section
      ref={ref}
      id={id}
      className={className}
      style={{ rotateX, y, scale, opacity, filter, transformPerspective: 1600, transformOrigin: '50% 0%' }}
    >
      {children}
    </motion.section>
  )
}

/** 3D tilt that follows the pointer, with a soft light sheen across the surface. */
export function Tilt({ children, className = '', max = 7 }) {
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const gx = useMotionValue(50)
  const gy = useMotionValue(50)
  const srx = useSpring(rx, { stiffness: 150, damping: 18 })
  const sry = useSpring(ry, { stiffness: 150, damping: 18 })
  const glare = useMotionTemplate`radial-gradient(500px circle at ${gx}% ${gy}%, rgba(255,255,255,0.09), transparent 45%)`

  if (!finePointer) return <div className={className}>{children}</div>

  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    ry.set((px - 0.5) * max * 2)
    rx.set(-(py - 0.5) * max * 2)
    gx.set(px * 100)
    gy.set(py * 100)
  }
  const leave = () => {
    rx.set(0)
    ry.set(0)
  }
  return (
    <motion.div
      className={`tilt ${className}`}
      onMouseMove={move}
      onMouseLeave={leave}
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 1200 }}
    >
      {children}
      <motion.span className="tilt__glare" style={{ background: glare }} aria-hidden />
    </motion.div>
  )
}

/** Pulls its child toward the cursor when hovered. */
export function Magnetic({ children, strength = 0.35 }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 200, damping: 14 })
  const sy = useSpring(y, { stiffness: 200, damping: 14 })
  if (!finePointer) return children
  return (
    <motion.span
      className="magnetic"
      style={{ x: sx, y: sy }}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        x.set((e.clientX - r.left - r.width / 2) * strength)
        y.set((e.clientY - r.top - r.height / 2) * strength)
      }}
      onMouseLeave={() => {
        x.set(0)
        y.set(0)
      }}
    >
      {children}
    </motion.span>
  )
}

/** Text that decodes from random glyphs into the real words. */
export function Scramble({ text, play, delay = 0 }) {
  const [out, setOut] = useState(text.replace(/\S/g, ' '))
  useEffect(() => {
    if (!play) return
    const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/<>#*'
    let frame = 0
    let id
    const t = setTimeout(() => {
      id = setInterval(() => {
        frame++
        const solved = Math.floor(frame / 1.6)
        setOut(
          [...text]
            .map((c, i) =>
              c === ' ' || i < solved ? c : glyphs[Math.floor(Math.random() * glyphs.length)]
            )
            .join('')
        )
        if (solved >= text.length) clearInterval(id)
      }, 30)
    }, delay * 1000)
    return () => {
      clearTimeout(t)
      clearInterval(id)
    }
  }, [play, text, delay])
  return <span aria-label={text}>{out}</span>
}

/** Counts up to a number when scrolled into view. */
export function Counter({ value, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, value, { duration: 1.8, ease, onUpdate: (v) => setN(Math.round(v)) })
    return () => c.stop()
  }, [inView, value])
  return (
    <span ref={ref}>
      {n}
      {suffix}
    </span>
  )
}
