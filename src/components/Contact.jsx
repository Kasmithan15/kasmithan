import { useState } from 'react'
import { ArrowUp, ArrowUpRight, Download, Github, Linkedin, Mail, Send } from 'lucide-react'
import { profile } from '../data.js'
import { SectionLabel, GoldTitle, Reveal, Tilt, Magnetic } from './ui.jsx'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  // No server needed: opens the visitor's mail app with the message filled in.
  const send = (e) => {
    e.preventDefault()
    const subject = `Portfolio enquiry from ${form.name}`
    const body = `${form.message}\n\n— ${form.name} (${form.email})`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <section className="section contact" id="contact">
      <div className="contact__glow" aria-hidden />
      <div className="contact__grid">
        <div>
          <SectionLabel index="05">Contact</SectionLabel>
          <GoldTitle lines={['Have an idea?', "Let's build it."]} className="contact__title" />
          <Reveal delay={0.15}>
            <p className="contact__text">
              I'm open to internships, freelance projects and collaborations. Tell me what you're
              building — I usually reply within a day.
            </p>
          </Reveal>
          <Reveal delay={0.25}>
            <Magnetic strength={0.15}>
              <a href={`mailto:${profile.email}`} className="contact__email">
                <Mail size={20} /> {profile.email} <ArrowUpRight size={20} />
              </a>
            </Magnetic>
          </Reveal>
          <Reveal delay={0.35} className="contact__links">
            <a href={profile.github} target="_blank" rel="noreferrer" className="btn btn--ghost">
              <Github size={16} /> GitHub
            </a>
            {profile.linkedin && (
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn btn--ghost">
                <Linkedin size={16} /> LinkedIn
              </a>
            )}
            {profile.resume && (
              <a href={profile.resume} download className="btn btn--gold">
                Resume <Download size={16} />
              </a>
            )}
          </Reveal>
        </div>

        <Reveal className="cform" delay={0.2} y={90} from={{ x: 80, rotateX: 0, rotateY: -18 }}>
          <Tilt max={4}>
          <form onSubmit={send}>
            <p className="cform__title">// New message</p>
            <div className="cform__row">
              <label>
                <span>// Name</span>
                <input required value={form.name} onChange={set('name')} placeholder="Your name" />
              </label>
              <label>
                <span>// Email</span>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={set('email')}
                  placeholder="you@example.com"
                />
              </label>
            </div>
            <label>
              <span>// Message</span>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={set('message')}
                placeholder="Tell me about your project…"
              />
            </label>
            <button className="btn btn--gold cform__send" type="submit">
              Send message <Send size={15} />
            </button>
          </form>
          </Tilt>
        </Reveal>
      </div>

      <footer className="footer">
        <em className="signature">{profile.name}</em>
        <p>
          © {new Date().getFullYear()} {profile.fullName} · Designed & built with React
        </p>
        <a href="#top" className="footer__top">
          Back to top <ArrowUp size={14} />
        </a>
      </footer>
    </section>
  )
}
