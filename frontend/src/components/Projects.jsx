import { useEffect } from 'react'

const PROJECTS = [
  {
    num:     '// 01',
    name:    'InfraVista',
    sub:     'CloudOps Monitoring & Deployment Platform',
    desc:    'A full-featured CloudOps platform with automated deployments, version-controlled infrastructure, rollback orchestration, and real-time dashboards for latency, uptime & resource metrics. Distributed rate-limiting and role-bound service accounts harden security end-to-end.',
    metrics: [{ val:'95%', lbl:'Deploy Auto' }, { val:'↓60%', lbl:'Ops Toil' }, { val:'99.9%', lbl:'Uptime' }],
    tech:    ['Spring Boot','React','Terraform','AWS','Kubernetes','Prometheus'],
    github:  'https://github.com/bv258njit',
    aiml:    false,
  },
  {
    num:     '// 02',
    name:    'StreamForge',
    sub:     'Distributed Event Processing System',
    desc:    'A high-throughput log streaming platform engineered to process 2M+ events per hour with sub-second latency. Features fault-tolerant stream processors with checkpointing, replication, predictive scaling, and dynamic partition rebalancing.',
    metrics: [{ val:'2M+', lbl:'Events/hr' }, { val:'<1s', lbl:'Latency' }, { val:'↑35%', lbl:'Throughput' }],
    tech:    ['Kafka','Node.js','AWS Lambda','Redis'],
    github:  'https://github.com/bv258njit',
    aiml:    false,
  },
  {
    num:     '// 03',
    name:    'FinSight',
    sub:     'AI-Driven Credit Risk Platform',
    desc:    'An end-to-end ML platform with async inference microservices, intelligent caching, and automated CI/CD retraining workflows. Built with LightGBM for credit risk scoring — secured with JWT + rate limiting and deployed on Kubernetes.',
    metrics: [{ val:'↑23%', lbl:'Accuracy' }, { val:'↓40%', lbl:'Latency' }, { val:'↑35%', lbl:'Throughput' }],
    tech:    ['FastAPI','LightGBM','React','Kubernetes','Python'],
    github:  'https://github.com/bv258njit',
    aiml:    true,
  },
]

export default function Projects() {
  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') })
    }, { threshold: 0.1 })
    document.querySelectorAll('#projects .reveal').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <section id="projects" className="alt">
      <div className="sec-tag reveal">// featured projects</div>
      <h2 className="sec-title reveal">Things I've <span>Shipped</span></h2>
      <p className="sec-sub reveal">
        Production-ready systems — not just demos. Built for scale, reliability &amp; real-world impact.
      </p>

      <div className="proj-grid">
        {PROJECTS.map((p, i) => (
          <div className={`proj-card reveal reveal-delay-${i}`} key={p.name}>
            <div className="proj-num">
              {p.num}
              {p.aiml && <span className="ai-badge">AI / ML</span>}
            </div>
            <div className="proj-name">{p.name}</div>
            <div className="proj-sub">{p.sub}</div>
            <div className="proj-desc">{p.desc}</div>
            <div className="proj-metrics">
              {p.metrics.map(m => (
                <div className="pm" key={m.lbl}>
                  <div className="pm-val">{m.val}</div>
                  <div className="pm-lbl">{m.lbl}</div>
                </div>
              ))}
            </div>
            <div className="proj-tech">
              {p.tech.map(t => <span className="tt" key={t}>{t}</span>)}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
