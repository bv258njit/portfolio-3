import { useEffect } from 'react'

const JOBS = [
  {
    date:    'Jun 2022 – Jun 2023 · Bangalore, India',
    company: 'Honeywell Aerospace',
    role:    'Software Engineer (Intern → Full Contribution)',
    dotColor:'var(--accent-cyan)',
    bullets: [
      'Built ReactJS dashboards & Spring Boot microservices for the PSE platform, powering program health tracking across Honeywell\'s aerospace portfolio.',
      'Developed REST APIs for telemetry & lifecycle metadata; improved API response times by 25% using async orchestration.',
      'Implemented Docker + Kubernetes deployments and automated staging→prod pipelines with Jenkins + ArgoCD.',
      'Achieved 90% test coverage with Jest/JUnit; improved UI load times by 25% through caching & component optimization.',
      'Enhanced distributed logging via OpenTelemetry, cutting root-cause isolation time by 40% in production.',
      'Optimised Kafka → Spring Boot ingestion, reducing message lag by 30% during peak loads.',
    ],
    badges: ['↑25% faster', '90% test coverage', '↓40%', '↓30% lag'],
  },
  {
    date:    'Mar 2022 – Jun 2022 · Hyderabad, India',
    company: 'Asset Telematics Pvt Ltd',
    role:    'Software Development Intern',
    dotColor:'var(--accent-purple)',
    dateColor:'var(--accent-purple)',
    bullets: [
      'Designed MERN-based school management portals with Node.js microservices, JWT auth, and hybrid MongoDB + SQL Server data models.',
      'Deployed on Azure Kubernetes Service; cut build & deployment time by 50% via automated Azure DevOps pipelines.',
      'Built React dashboards for real-time events, attendance & GPS telemetry; improved scalability by 3×.',
      'Implemented Redis caching & API throttling, reducing server load by 27%.',
      'Refactored monolithic legacy modules into independent microservices, accelerating release cycles.',
    ],
  },
  {
    date:    'Aug 2020 – Dec 2021 · Manipal, India',
    company: 'Scio Benevolent Foundation',
    role:    'Web Developer (Volunteer)',
    dotColor:'var(--accent-green)',
    dateColor:'var(--accent-green)',
    bullets: [
      'Built donor & volunteer portals using React + Spring Boot with secure Stripe/Razorpay payment integration.',
      'Automated donation & event workflows, reducing manual operations by 60%.',
      'Deployed Prometheus + Slack alert hooks, cutting platform incident response time by 45%.',
    ],
  },
]

export default function Experience() {
  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') })
    }, { threshold: 0.1 })
    document.querySelectorAll('#experience .reveal').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <section id="experience">
      <div className="sec-tag reveal">// professional experience</div>
      <h2 className="sec-title reveal">Where I've <span>Built</span></h2>
      <p className="sec-sub reveal">
        Real products, real scale, real impact — from aerospace telemetry to school management to nonprofit platforms.
      </p>

      <div className="timeline">
        {JOBS.map((job, i) => (
          <div className={`tl-item reveal reveal-delay-${i}`} key={job.company}>
            <div className="tl-dot" style={{ background: job.dotColor, boxShadow: `0 0 14px ${job.dotColor}` }} />
            <div className="tl-date" style={{ color: job.dateColor || 'var(--accent-cyan)' }}>{job.date}</div>
            <div className="tl-co">{job.company}</div>
            <div className="tl-role">{job.role}</div>
            <div className="tl-card">
              <ul className="tl-bullets">
                {job.bullets.map((b, j) => <li key={j}>{b}</li>)}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
