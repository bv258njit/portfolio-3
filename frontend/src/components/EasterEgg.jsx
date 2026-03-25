import { useEffect, useRef } from 'react'

function launchConfetti(canvas) {
  const ctx = canvas.getContext('2d')
  canvas.width  = window.innerWidth
  canvas.height = window.innerHeight
  const colors  = ['#00e5ff','#8b5cf6','#10b981','#f59e0b','#f43f5e','#fff']
  const pieces  = Array.from({ length: 160 }, () => ({
    x:     Math.random() * canvas.width,
    y:     Math.random() * canvas.height - canvas.height,
    w:     Math.random() * 10 + 4,
    h:     Math.random() * 6  + 3,
    color: colors[Math.floor(Math.random() * colors.length)],
    rot:   Math.random() * 360,
    vx:    (Math.random() - 0.5) * 4,
    vy:    Math.random() * 4 + 2,
    vr:    (Math.random() - 0.5) * 5,
  }))
  let frame = 0
  const anim = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    pieces.forEach(p => {
      ctx.save()
      ctx.translate(p.x, p.y)
      ctx.rotate(p.rot * Math.PI / 180)
      ctx.fillStyle = p.color
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h)
      ctx.restore()
      p.x += p.vx; p.y += p.vy; p.rot += p.vr
    })
    if (++frame < 200) requestAnimationFrame(anim)
    else ctx.clearRect(0, 0, canvas.width, canvas.height)
  }
  anim()
}

export default function EasterEgg({ open, onClose }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    if (open && canvasRef.current) launchConfetti(canvasRef.current)
  }, [open])

  return (
    <>
      <canvas
        ref={canvasRef}
        style={{ position:'fixed', inset:0, zIndex:19999, pointerEvents:'none' }}
      />
      <div className={`egg-overlay ${open ? 'open' : ''}`}>
        <div className="egg-text">
          <span className="egg-big">🎉 Hire Me!</span>
          You just typed <span style={{ color:'var(--accent-cyan)' }}>"hire nikhil"</span> — great taste.
          <br />
          I build systems that process <strong style={{ color:'#fff' }}>2M+ events/hour</strong>,
          <br />
          automate <strong style={{ color:'#fff' }}>95% of deployments</strong>, and ship
          <br />
          AI-powered platforms that actually work.
          <br />
          Let's build something exceptional together.
        </div>
        <button className="egg-close" onClick={onClose}>← Back to Portfolio</button>
      </div>
    </>
  )
}
