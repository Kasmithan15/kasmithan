import { skills } from '../data.js'
import { SectionLabel, GoldTitle, Reveal, Scene, Tilt } from './ui.jsx'

export default function Skills() {
  // Gold glow follows the pointer inside each card.
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
  }

  return (
    <Scene className="section skills" id="skills">
      <SectionLabel index="03">Expertise</SectionLabel>
      <GoldTitle lines={['Craft refined.', 'Precision applied.']} />

      <div className="bento">
        {skills.map((s, i) => (
          <Reveal key={s.title} delay={(i % 3) * 0.12} y={80} className={`skill ${s.wide ? 'skill--wide' : ''}`}>
            <Tilt className="skill__tilt">
            <div className="skill__inner" onMouseMove={onMove}>
              <span className="skill__edge" aria-hidden />
              <div className="skill__top">
                <span className="skill__kicker">{s.kicker}</span>
                <span className="skill__idx">{String(i + 1).padStart(2, '0')}</span>
              </div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <ul className="tags">
                {s.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            </Tilt>
          </Reveal>
        ))}
      </div>
    </Scene>
  )
}
