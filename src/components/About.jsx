import { about, stats } from '../data.js'
import { SectionLabel, GoldTitle, Reveal, Counter, Scene } from './ui.jsx'

export default function About() {
  return (
    <Scene className="section about" id="about">
      <div className="about__grid">
        <div>
          <SectionLabel index="01">About me</SectionLabel>
          <GoldTitle lines={["I don't just write code.", "I build what's next."]} className="about__title" />
        </div>

        <div className="about__body">
          {about.paragraphs.map((p, i) => (
            <Reveal key={i} delay={0.1 + i * 0.1}>
              <p className="about__text" dangerouslySetInnerHTML={{ __html: p }} />
            </Reveal>
          ))}

          <div className="stats">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={0.12 * i} className="stat" y={30}>
                <strong>{s.text ?? <Counter value={s.value} suffix={s.suffix} />}</strong>
                <span>{s.label}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Scene>
  )
}
