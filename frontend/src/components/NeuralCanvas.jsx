import { useEffect, useRef } from 'react'
import { useTheme } from '../App'

const LABELS = [
  'React','Java','Spring','Node.js','Kafka','Docker','K8s','AWS',
  'Redis','LightGBM','FastAPI','Terraform','Grafana','MongoDB',
  'TypeScript','Python','ArgoCD','Prometheus',
]

export default function NeuralCanvas() {
  const canvasRef = useRef(null)
  const { dark } = useTheme()
  const mouse = useRef({ x: -9999, y: -9999 })

  useEffect(() => {
    const cv = canvasRef.current
    const ctx = cv.getContext('2d')
    let nodes = []
    let animId

    const resize = () => {
      cv.width  = window.innerWidth
      cv.height = window.innerHeight
      initNodes()
    }

    const initNodes = () => {
      const count = Math.min(28, Math.floor(cv.width * cv.height / 28000))
      nodes = Array.from({ length: count }, (_, i) => ({
        x:  Math.random() * cv.width,
        y:  Math.random() * cv.height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r:  Math.random() * 2.5 + 1.5,
        label: LABELS[i % LABELS.length],
        opacity: Math.random() * 0.5 + 0.3,
      }))
    }

    const draw = () => {
      ctx.clearRect(0, 0, cv.width, cv.height)
      const lineC = dark ? 'rgba(0,229,255,' : 'rgba(2,132,199,'
      const nodeC = dark ? 'rgba(0,229,255,' : 'rgba(2,132,199,'

      // edges
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x
          const dy = nodes[i].y - nodes[j].y
          const d = Math.hypot(dx, dy)
          if (d < 160) {
            ctx.beginPath()
            ctx.moveTo(nodes[i].x, nodes[i].y)
            ctx.lineTo(nodes[j].x, nodes[j].y)
            ctx.strokeStyle = lineC + (1 - d / 160) * 0.18 + ')'
            ctx.lineWidth = 0.8
            ctx.stroke()
          }
        }
      }

      // nodes
      nodes.forEach(n => {
        const dm = Math.hypot(n.x - mouse.current.x, n.y - mouse.current.y)
        const glow = dm < 120
        ctx.beginPath()
        ctx.arc(n.x, n.y, glow ? n.r * 2.2 : n.r, 0, Math.PI * 2)
        ctx.fillStyle = nodeC + (glow ? 0.85 : n.opacity) + ')'
        ctx.fill()
        if (glow) {
          ctx.font = '11px JetBrains Mono,monospace'
          ctx.fillStyle = nodeC + '0.75)'
          ctx.fillText(n.label, n.x + 8, n.y - 6)
        }
        n.x += n.vx; n.y += n.vy
        if (n.x < 0 || n.x > cv.width)  n.vx *= -1
        if (n.y < 0 || n.y > cv.height) n.vy *= -1
      })

      animId = requestAnimationFrame(draw)
    }

    const onMouse = e => { mouse.current = { x: e.clientX, y: e.clientY } }

    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', onMouse)
    resize()
    draw()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMouse)
    }
  }, [dark])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed', top: 0, left: 0,
        width: '100%', height: '100%',
        zIndex: 0, pointerEvents: 'none', opacity: 0.4,
      }}
    />
  )
}
