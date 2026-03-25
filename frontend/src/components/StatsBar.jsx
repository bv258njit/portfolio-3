import { useEffect, useRef } from 'react'

const STATS = [
  { count: 3,  suffix: '+ yrs',        label: 'Engineering Experience' },
  { count: 2,  suffix: 'M+ Events/hr', label: 'StreamForge Throughput' },
  { count: 95, suffix: '% Deploy Auto',label: 'InfraVista Automation'  },
  { count: 3,  suffix: ' Companies',   label: 'Industry Experience'    },
]

function StatItem({ count, suffix, label, delay }) {
  const numRef = useRef(null)
  const observed = useRef(false)

  useEffect(() => {
    const el = numRef.current
    const observer = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && !observed.current) {
        observed.current = true
        let cur = 0
        const step = count / 60
        const timer = setInterval(() => {
          cur = Math.min(cur + step, count)
          if (el) el.textContent = Math.floor(cur) + suffix
          if (cur >= count) clearInterval(timer)
        }, 18)
      }
      // reveal
      entries[0].target.closest('.stat').classList.add('visible')
    }, { threshold: 0.5 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [count, suffix])

  return (
    <div className={`stat reveal reveal-delay-${delay}`}>
      <div className="stat-num" ref={numRef}>0{suffix}</div>
      <div className="stat-lbl">{label}</div>
    </div>
  )
}

export default function StatsBar() {
  return (
    <div className="stats-bar">
      {STATS.map((s, i) => <StatItem key={i} {...s} delay={i} />)}
    </div>
  )
}
