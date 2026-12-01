import { motion, useScroll, useSpring } from 'framer-motion'

/** Thin silver line along the top edge that fills as you scroll. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return <motion.div className="progress" style={{ scaleX }} aria-hidden />
}
