import { useEffect } from 'react'

export default function About() {
  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') })
    }, { threshold: 0.12 })
    document.querySelectorAll('#about .reveal').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <section id="about">
      <div className="sec-tag reveal">// about me</div>
      <h2 className="sec-title reveal">Engineered for <span>Impact</span></h2>

      <div className="about-grid">
        <div className="about-text reveal">
          <p>
            I'm <strong>Bhanu Sai Nikhil Vinnakota</strong> — a Full-Stack Software Engineer with close to{' '}
            <strong>3 years of experience</strong> building scalable, cloud-native applications
            using <strong>Java/Spring Boot, React, Node.js</strong>, and microservices architectures.
          </p>
          <p>
            I've built telemetry pipelines at <strong>Honeywell Aerospace</strong>, real-time GPS tracking
            platforms at <strong>Asset Telematics</strong>, and open-source donor portals at{' '}
            <strong>Scio Benevolent Foundation</strong>. My code runs in production, at scale, with measurable impact.
          </p>
          <p>
            I'm expanding into <strong>AI/ML engineering</strong> — building intelligent microservices,
            ML inference pipelines, and credit risk models. I hold both{' '}
            <strong>AWS</strong> and <strong>Azure</strong> certifications and love the intersection of
            cloud infrastructure and intelligent systems.
          </p>

          <div className="about-chips">
            {[
              ['🎓','M.S. CS — NJIT'],
              ['🎓','B.Tech — MIT Manipal'],
              ['📍','New Jersey, USA'],
              ['✈️','Open to Relocate'],
              ['☁️','AWS Certified'],
              ['🔷','Azure Certified'],
            ].map(([icon, text]) => (
              <span className="chip" key={text}>
                <span>{icon}</span> {text}
              </span>
            ))}
          </div>
        </div>

        <div className="terminal reveal reveal-delay-2">
          <div className="term-bar">
            <div className="td td-r" /><div className="td td-y" /><div className="td td-g" />
            <span className="term-title">nikhil@portfolio ~ zsh</span>
          </div>
          <div className="term-body">
            <span className="tl"><span className="tp">nikhil@portfolio</span> <span className="tc">$ cat engineer.json</span></span>
            <span className="to">{'{'}</span>
            <span className="to">&nbsp;&nbsp;<span className="tk">"name"</span>: <span className="tv">"Bhanu Sai Nikhil Vinnakota"</span>,</span>
            <span className="to">&nbsp;&nbsp;<span className="tk">"role"</span>: <span className="tv">"Full-Stack &amp; AI/ML Engineer"</span>,</span>
            <span className="to">&nbsp;&nbsp;<span className="tk">"location"</span>: <span className="tv">"New Jersey, USA 🇺🇸"</span>,</span>
            <span className="to">&nbsp;&nbsp;<span className="tk">"stack"</span>: <span className="tv">["Java", "React", "AWS"]</span>,</span>
            <span className="to">&nbsp;&nbsp;<span className="tk">"superpower"</span>: <span className="tv">"distributed systems"</span>,</span>
            <span className="to">&nbsp;&nbsp;<span className="tk">"open_to"</span>: <span className="tv">"full-time roles"</span>,</span>
            <span className="to">&nbsp;&nbsp;<span className="tk">"status"</span>: <span className="tv">"actively looking 🚀"</span></span>
            <span className="to">{'}'}</span>
            <span className="tl" style={{ marginTop: '.6rem' }}>
              <span className="tp">nikhil@portfolio</span> <span className="tc">$ </span>
              <span className="t-cur" />
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
