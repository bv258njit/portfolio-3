import { useEffect, useRef } from 'react'

const ROLES = [
  'Full-Stack Software Engineer',
  'Cloud & DevOps Architect',
  'AI/ML Systems Engineer',
  'Java | Spring Boot | React | AWS',
]

export default function Hero() {
  const typeRef = useRef(null)

  useEffect(() => {
    let ri = 0, ci = 0, deleting = false
    let timerId

    const tick = () => {
      const word = ROLES[ri]
      if (typeRef.current) {
        typeRef.current.textContent = deleting
          ? word.slice(0, ci--)
          : word.slice(0, ci++)
      }
      if (!deleting && ci > word.length) {
        timerId = setTimeout(() => { deleting = true; tick() }, 1800)
        return
      }
      if (deleting && ci < 0) {
        deleting = false
        ri = (ri + 1) % ROLES.length
        ci = 0
        timerId = setTimeout(tick, 400)
        return
      }
      timerId = setTimeout(tick, deleting ? 45 : 75)
    }

    timerId = setTimeout(tick, 1600)
    return () => clearTimeout(timerId)
  }, [])

  return (
    <section className="hero" id="hero">
      <p className="hero-eyebrow">Hello, World! I'm</p>

      <h1 className="hero-name">
        <span className="glitch" data-text="Nikhil Vinnakota">
          Nikhil Vinnakota
        </span>
      </h1>

      <div className="hero-roles">
        <span ref={typeRef} />
        <span className="type-cursor" />
      </div>

      <p className="hero-desc">
        I build <strong>production-grade, cloud-native systems</strong> at the intersection of
        Full-Stack Engineering, Distributed Systems &amp; AI/ML.
        Currently based in <strong>New Jersey, USA</strong> — open to roles nationwide.
      </p>

      <div className="hero-cta">
        <a href="#projects" className="btn-primary">⚡ View My Work</a>
        <a
          href="/NikhilVinnakota_Resume.pdf"
          download
          className="btn-outline"
        >
          ⬇ Download Resume
        </a>
      </div>

      <div className="hero-bottom">
        <div className="hero-socials">
          <a href="mailto:vinnakota.nikhil@gmail.com">✉ vinnakota.nikhil@gmail.com</a>
          <a href="https://github.com/bv258njit" target="_blank" rel="noreferrer">⌥ GitHub</a>
          <a href="https://www.linkedin.com/in/nikhil-v-556250379" target="_blank" rel="noreferrer">in LinkedIn</a>
        </div>
        <div className="scroll-hint">
          <span>SCROLL</span>
          <div className="scroll-line" />
        </div>
      </div>
    </section>
  )
}
