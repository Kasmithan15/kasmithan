import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, Github } from 'lucide-react'
import { projects } from '../data.js'
import { SectionLabel, GoldTitle, Reveal, Tilt } from './ui.jsx'

const zoomSpring = { type: 'spring', stiffness: 140, damping: 20, mass: 0.9 }

function Card({ p, i, focus, setHover, wrapRef }) {
  const num = String(i + 1).padStart(2, '0')

  // Zoom: the card in focus (in view, or under the mouse) zooms in;
  // cards already passed zoom out and dim behind it; cards still to come wait slightly small.
  const isFocus = i === focus
  const behind = i < focus ? focus - i : 0
  const scale = isFocus ? 1.035 : behind ? Math.max(0.86, 0.95 - (behind - 1) * 0.025) : 0.95
  const dim = isFocus ? 0 : behind ? 0.55 : 0.25

  // Entrance: the card rises tilted back in 3D and blurred, flattening as it lands.
  const wrap = useRef(null)
  const { scrollYProgress: enter } = useScroll({ target: wrap, offset: ['start end', 'start 35%'] })
  useEffect(() => {
    wrapRef(i, wrap.current)
  }, [i, wrapRef])
  const rotateX = useTransform(enter, [0, 1], [28, 0])
  const enterOpacity = useTransform(enter, [0, 0.6], [0, 1])
  const enterBlur = useTransform(enter, [0, 0.8], ['blur(10px)', 'blur(0px)'])

  return (
    <div
      ref={wrap}
      className="pcard-wrap"
      style={{ top: `calc(90px + ${i * 14}px)` }}
      onMouseEnter={() => setHover(i)}
      onMouseLeave={() => setHover(null)}
    >
      <Tilt max={4}>
      <motion.article
        className={`pcard ${isFocus ? 'pcard--focus' : ''}`}
        style={{ rotateX, opacity: enterOpacity, filter: enterBlur, transformPerspective: 1400 }}
        animate={{ scale }}
        transition={zoomSpring}
      >
        <motion.div className="pcard__dim" animate={{ opacity: dim }} transition={{ duration: 0.5 }} />
        <span className="pcard__bignum" aria-hidden>
          {num}
        </span>
        <div className="pcard__main">
          <p className="pcard__kicker">
            <b>{num} //</b> {p.category}
          </p>
          <h3 className="pcard__title">{p.title}</h3>
          <p className="pcard__desc">{p.description}</p>
          <ul className="tags">
            {p.tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <div className="pcard__links">
            {p.live && (
              <a href={p.live} target="_blank" rel="noreferrer" className="btn btn--gold btn--sm">
                {p.liveLabel || 'Live site'} <ArrowUpRight size={14} />
              </a>
            )}
            <a href={p.repo} target="_blank" rel="noreferrer" className="btn btn--ghost btn--sm">
              <Github size={14} /> Source
            </a>
          </div>
        </div>
        <aside className="pcard__metrics">
          <p className="pcard__metrics-title">// Architecture metrics</p>
          <dl>
            {p.metrics.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </motion.article>
      </Tilt>
    </div>
  )
}

export default function Projects() {
  const wraps = useRef([])
  const [active, setActive] = useState(0)
  const [hover, setHover] = useState(null)
  // The mouse can pull focus to the card in front or ones still coming up,
  // but not to cards already stacked behind (only their edge is visible).
  const focus = hover != null && hover >= active ? hover : active

  // The active card is the last one whose top has climbed past the middle of the screen.
  useEffect(() => {
    let raf = 0
    const check = () => {
      raf = 0
      const line = window.innerHeight * 0.55
      let a = 0
      wraps.current.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top < line) a = i
      })
      setActive(a)
    }
    const on = () => {
      if (!raf) raf = requestAnimationFrame(check)
    }
    check()
    window.addEventListener('scroll', on, { passive: true })
    window.addEventListener('resize', on)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', on)
      window.removeEventListener('resize', on)
    }
  }, [])

  const wrapRef = useRef((i, el) => {
    wraps.current[i] = el
  }).current

  return (
    <section className="section projects" id="projects">
      <div className="projects__head">
        <div>
          <SectionLabel index="02">Featured work</SectionLabel>
          <GoldTitle lines={['Selected works.', 'Engineered value.']} />
        </div>
        <Reveal className="projects__note" delay={0.2}>
          Scroll to unfold each build. Every project was made to solve a real problem — from
          full-stack platforms to websites for local businesses.
        </Reveal>
      </div>

      <div className="projects__stack">
        {projects.map((p, i) => (
          <Card key={p.title} p={p} i={i} focus={focus} setHover={setHover} wrapRef={wrapRef} />
        ))}
      </div>
    </section>
  )
}
