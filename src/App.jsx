import { useEffect, useState } from 'react'
import Lenis from 'lenis'
import { AnimatePresence } from 'framer-motion'
import Intro from './components/Intro.jsx'
import Nav from './components/Nav.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Projects from './components/Projects.jsx'
import Skills from './components/Skills.jsx'
import Journey from './components/Journey.jsx'
import Contact from './components/Contact.jsx'
import Cursor from './components/Cursor.jsx'
import Marquee from './components/Marquee.jsx'
import ScrollProgress from './components/ScrollProgress.jsx'

const reduceMotion =
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Always start at the top so the intro plays from the beginning.
if (typeof window !== 'undefined' && 'scrollRestoration' in history) {
  history.scrollRestoration = 'manual'
  window.scrollTo(0, 0)
}

export default function App() {
  const [loading, setLoading] = useState(!reduceMotion)

  // Smooth scrolling + smooth in-page anchor links.
  useEffect(() => {
    if (reduceMotion) return
    const lenis = new Lenis({ lerp: 0.09 })
    let raf
    const loop = (t) => {
      lenis.raf(t)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]')
      if (!a) return
      const id = a.getAttribute('href')
      const el = id === '#' || id === '#top' ? 0 : document.querySelector(id)
      if (el === null) return
      e.preventDefault()
      lenis.scrollTo(el, { offset: -70, duration: 1.6 })
    }
    document.addEventListener('click', onClick)
    return () => {
      cancelAnimationFrame(raf)
      document.removeEventListener('click', onClick)
      lenis.destroy()
    }
  }, [])

  // Lock scrolling while the intro plays.
  useEffect(() => {
    document.documentElement.style.overflow = loading ? 'hidden' : ''
  }, [loading])

  return (
    <>
      <AnimatePresence>{loading && <Intro onDone={() => setLoading(false)} />}</AnimatePresence>
      <Cursor />
      <ScrollProgress />
      <div className="grain" aria-hidden />
      <Nav />
      <main>
        <Hero ready={!loading} />
        <Marquee
          top={['Full stack developer', 'UI / UX designer', 'Motion & 3D', 'Based in Sri Lanka']}
          bottom={['React', 'Node.js', 'TypeScript', 'Three.js', 'PostgreSQL', 'Framer Motion']}
        />
        <About />
        <Projects />
        <Skills />
        <Journey />
        <Marquee top={["Let's build something", 'Open to internships', 'Available for freelance']} />
        <Contact />
      </main>
    </>
  )
}
