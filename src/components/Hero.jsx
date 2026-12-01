import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform, useScroll } from 'framer-motion'
import { ArrowUpRight, Download } from 'lucide-react'
import { profile } from '../data.js'
import { GoldTitle, Magnetic, Scramble } from './ui.jsx'

const ease = [0.22, 1, 0.36, 1]

/** Floating dust particles drifting through the spotlight beam. */
function Dust() {
  const ref = useRef(null)
  useEffect(() => {
    const c = ref.current
    const ctx = c.getContext('2d')
    let w, h, raf
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const resize = () => {
      w = c.clientWidth
      h = c.clientHeight
      c.width = w * dpr
      c.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)
    const parts = Array.from({ length: 70 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.6 + 0.3,
      vx: (Math.random() - 0.5) * 0.00015,
      vy: -Math.random() * 0.00025 - 0.00005,
      a: Math.random() * 0.6 + 0.2,
      t: Math.random() * Math.PI * 2,
    }))
    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      for (const p of parts) {
        p.x += p.vx
        p.y += p.vy
        p.t += 0.02
        if (p.y < -0.02) {
          p.y = 1.02
          p.x = Math.random()
        }
        // Brighter inside the cone (centre of canvas), dim at the edges.
        const cone = 1 - Math.min(1, Math.abs(p.x - 0.5) / (0.18 + p.y * 0.32))
        const alpha = p.a * Math.max(0, cone) * (0.6 + 0.4 * Math.sin(p.t))
        if (alpha <= 0.01) continue
        ctx.beginPath()
        ctx.arc(p.x * w, p.y * h, p.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(236, 242, 250, ${alpha})`
        ctx.fill()
      }
      raf = requestAnimationFrame(draw)
    }
    draw()
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])
  return <canvas ref={ref} className="hero__dust" aria-hidden />
}

export default function Hero({ ready }) {
  // Subtle parallax that follows the mouse.
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 60, damping: 20 })
  const sy = useSpring(my, { stiffness: 60, damping: 20 })
  const textX = useTransform(sx, (v) => v * 10)
  // the figure turns slightly toward the cursor, in 3D
  const photoRY = useTransform(sx, (v) => v * 10)
  const photoRX = useTransform(sy, (v) => v * -5)
  const photoX = useTransform(sx, (v) => v * -18)

  const { scrollY } = useScroll()
  const fade = useTransform(scrollY, [0, 650], [1, 0])
  const sink = useTransform(scrollY, [0, 650], [0, 140])
  const shrink = useTransform(scrollY, [0, 650], [1, 0.9])
  const blurOut = useTransform(scrollY, [0, 650], ['blur(0px)', 'blur(10px)'])

  const onMove = (e) => {
    mx.set(e.clientX / window.innerWidth - 0.5)
    my.set(e.clientY / window.innerHeight - 0.5)
  }

  const show = ready ? 'show' : 'hidden'
  // On phones the photo sits below the text, so skip the scroll fade/parallax there.
  const [desktop] = useState(() => window.matchMedia('(min-width: 901px)').matches)

  return (
    <section className="hero" id="top" onMouseMove={onMove}>
      <div className="hero__bg" aria-hidden />

      <motion.div className="hero__stage" style={desktop ? { opacity: fade, scale: shrink, filter: blurOut } : undefined}>
        {/* Spotlight flickers on after the intro */}
        <motion.div
          className="hero__beam"
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: [0, 0.9, 0.2, 1, 0.6, 1] } : {}}
          transition={{ duration: 1.4, delay: 0.2, times: [0, 0.15, 0.3, 0.5, 0.65, 1] }}
        />
        <motion.div
          className="hero__floor"
          initial={{ opacity: 0 }}
          animate={ready ? { opacity: 1 } : {}}
          transition={{ duration: 1.2, delay: 0.9 }}
        />
        <div className="hero__fog" aria-hidden>
          <span />
          <span />
          <span />
        </div>
        <Dust />
        <motion.div
          className="hero__photo"
          style={{ rotateY: photoRY, rotateX: photoRX, x: photoX, transformPerspective: 1200 }}
        >
          {/* the figure starts small and deep in the stage, then steps forward into the light */}
          <motion.div
            className="hero__walk"
            initial={{ opacity: 0, scale: 0.78, y: -30, filter: 'brightness(0) blur(6px)' }}
            animate={ready ? { opacity: 1, scale: 1, y: 0, filter: 'brightness(1) blur(0px)' } : {}}
            transition={{ duration: 2.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <img src="/hero.png" alt={`${profile.name} in a grey suit`} />
          </motion.div>
        </motion.div>

        <motion.div
          className="hero__quote"
          initial={{ opacity: 0, x: 20 }}
          animate={ready ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 1, delay: 1.6, ease }}
        >
          {profile.quote.map((q) => (
            <span key={q}>{q}</span>
          ))}
          <em className="signature">{profile.name}</em>
        </motion.div>

        <motion.div
          className="coin"
          initial={{ opacity: 0, scale: 0.4 }}
          animate={ready ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, delay: 1.8, ease }}
          aria-hidden
        >
          <div className="coin__inner">
            <div className="coin__face">K</div>
            <div className="coin__face coin__face--back">K</div>
          </div>
        </motion.div>
      </motion.div>

      <motion.div className="hero__copy" style={desktop ? { x: textX, y: sink, opacity: fade, filter: blurOut } : undefined}>
        <motion.p
          className="hero__hello"
          initial={{ opacity: 0, y: 10 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="dot" /> Hello, I'm {profile.name} — based in {profile.location}
        </motion.p>

        <GoldTitle
          as="h1"
          className="hero__title"
          lines={['I build', 'digital', 'experiences']}
          play={ready}
          start={0.35}
        />

        <motion.div
          initial="hidden"
          animate={show}
          variants={{ show: { transition: { staggerChildren: 0.12, delayChildren: 1 } } }}
        >
          <motion.p className="hero__roles" variants={fadeUp}>
            {profile.roles.map((r, i) => (
              <span key={r}>
                {i > 0 && <i>·</i>}
                <Scramble text={r} play={ready} delay={1.1 + i * 0.35} />
              </span>
            ))}
          </motion.p>
          <motion.p className="hero__intro" variants={fadeUp}>
            {profile.intro}
          </motion.p>
          <motion.div className="hero__actions" variants={fadeUp}>
            <Magnetic>
              <a href="#projects" className="btn btn--gold">
                Explore my work <ArrowUpRight size={16} />
              </a>
            </Magnetic>
            {profile.resume ? (
              <a href={profile.resume} className="btn btn--ghost" download>
                Download resume <Download size={16} />
              </a>
            ) : (
              <Magnetic>
                <a href={profile.github} className="btn btn--ghost" target="_blank" rel="noreferrer">
                  View GitHub <ArrowUpRight size={16} />
                </a>
              </Magnetic>
            )}
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.a
        href="#about"
        className="hero__scroll"
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ delay: 2.2 }}
      >
        <span>Scroll</span>
        <i />
      </motion.a>
    </section>
  )
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
}
