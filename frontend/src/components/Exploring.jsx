import { useEffect } from 'react'

const ITEMS = [
  { icon:'🧠', title:'LLM Integration',        desc:'Building applications with LLMs via API, RAG pipelines, and fine-tuning workflows.',            tag:'in-progress' },
  { icon:'📊', title:'ML Systems Design',       desc:'Feature stores, model registries, online/offline serving architectures at scale.',             tag:'in-progress' },
  { icon:'⚡', title:'MLOps Pipelines',         desc:'CI/CD for ML: automated retraining, drift detection, A/B model rollouts.',                    tag:'building' },
  { icon:'🔬', title:'Deep Learning Foundations',desc:'Transformers, CNNs, and applying PyTorch to real-world classification problems.',             tag:'learning' },
]

export default function Exploring() {
  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') })
    }, { threshold: 0.1 })
    document.querySelectorAll('#exploring .reveal').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <section id="exploring">
      <div className="sec-tag reveal">// currently exploring</div>
      <h2 className="sec-title reveal">Leveling Up in <span>AI/ML</span></h2>
      <p className="sec-sub reveal">
        Actively deepening my AI/ML skill set to bridge the gap between intelligent models and production-grade systems.
      </p>
      <div className="explore-grid">
        {ITEMS.map((item, i) => (
          <div className={`ex-card reveal reveal-delay-${i}`} key={item.title}>
            <div className="ex-icon">{item.icon}</div>
            <div className="ex-title">{item.title}</div>
            <div className="ex-desc">{item.desc}</div>
            <span className="ex-tag">{item.tag}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
