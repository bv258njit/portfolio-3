import { useEffect } from 'react'

const CERTS = [
  { icon:'☁️', name:'AWS Certified Developer – Associate', issuer:'Amazon Web Services · DVA-C02' },
  { icon:'🔷', name:'Microsoft Certified: Azure Fundamentals', issuer:'Microsoft · AZ-900' },
]

export default function Certifications() {
  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') })
    }, { threshold: 0.1 })
    document.querySelectorAll('#certifications .reveal').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <section id="certifications" className="alt">
      <div className="sec-tag reveal">// certifications</div>
      <h2 className="sec-title reveal">Industry <span>Validated</span></h2>
      <div className="certs-grid">
        {CERTS.map((c, i) => (
          <div className={`cert-card reveal reveal-delay-${i}`} key={c.name}>
            <div className="cert-ico">{c.icon}</div>
            <div>
              <div className="cert-name">{c.name}</div>
              <div className="cert-issuer">{c.issuer}</div>
            </div>
            <div className="cert-badge">✓ Verified</div>
          </div>
        ))}
      </div>
    </section>
  )
}
