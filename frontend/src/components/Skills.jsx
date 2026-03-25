import { useEffect } from 'react'

const SKILL_CATS = [
  { icon: '⌨', title: 'Languages',       tags: ['Java','JavaScript (ES6+)','TypeScript','Python','SQL'] },
  { icon: '🖥', title: 'Frontend',        tags: ['ReactJS','Redux','Tailwind CSS','Material-UI'] },
  { icon: '⚙', title: 'Backend',         tags: ['Spring Boot','Node.js','Express.js','REST APIs','Microservices','JPA','Hibernate'] },
  { icon: '☁', title: 'Cloud',           tags: ['AWS EC2','AWS S3','AWS Lambda','AWS RDS','CloudFront','Azure AKS','Azure DevOps'] },
  { icon: '🚀', title: 'DevOps',          tags: ['Docker','Kubernetes','Jenkins','GitHub Actions','Terraform','ArgoCD'] },
  { icon: '🗄', title: 'Databases',       tags: ['MySQL','PostgreSQL','MongoDB','SQL Server','Redis'] },
  { icon: '📡', title: 'Streaming & Observability', tags: ['Kafka','Grafana','Prometheus','CloudWatch','Splunk','OpenTelemetry'] },
  { icon: '🤖', title: 'AI / ML',         tags: ['FastAPI','LightGBM','ML Microservices','Async Inference','CI/CD Retraining'] },
  { icon: '🧪', title: 'Testing',         tags: ['Jest','JUnit','Mocha','Selenium','Postman'] },
]

export default function Skills() {
  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') })
    }, { threshold: 0.1 })
    document.querySelectorAll('#skills .reveal').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <section id="skills" className="alt">
      <div className="sec-tag reveal">// technical skills</div>
      <h2 className="sec-title reveal">The <span>Toolkit</span></h2>
      <p className="sec-sub reveal">Full-stack to cloud-native to AI — here's what I bring to the table.</p>

      <div className="skills-grid">
        {SKILL_CATS.map((cat, i) => (
          <div className={`sk-card reveal reveal-delay-${i % 3}`} key={cat.title}>
            <div className="sk-head">{cat.icon} {cat.title}</div>
            <div className="sk-tags">
              {cat.tags.map(t => <span className="sk-tag" key={t}>{t}</span>)}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
