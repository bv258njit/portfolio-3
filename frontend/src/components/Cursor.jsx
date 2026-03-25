import { useEffect, useRef } from 'react'

export default function Cursor() {
  const dotRef  = useRef(null)
  const ringRef = useRef(null)
  const pos     = useRef({ mx: 0, my: 0, rx: 0, ry: 0 })

  useEffect(() => {
    const dot  = dotRef.current
    const ring = ringRef.current

    const onMove = e => {
      pos.current.mx = e.clientX
      pos.current.my = e.clientY
      dot.style.left = e.clientX + 'px'
      dot.style.top  = e.clientY + 'px'
    }

    const animate = () => {
      pos.current.rx += (pos.current.mx - pos.current.rx) * 0.12
      pos.current.ry += (pos.current.my - pos.current.ry) * 0.12
      ring.style.left = pos.current.rx + 'px'
      ring.style.top  = pos.current.ry + 'px'
      requestAnimationFrame(animate)
    }

    const addExpand = () => ring.classList.add('expand')
    const rmExpand  = () => ring.classList.remove('expand')

    const interactives = document.querySelectorAll(
      'a, button, .proj-card, .sk-card, .cert-card, .ex-card, .chip, .tl-card'
    )
    interactives.forEach(el => {
      el.addEventListener('mouseenter', addExpand)
      el.addEventListener('mouseleave', rmExpand)
    })

    window.addEventListener('mousemove', onMove)
    animate()

    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <>
      <div className="c-dot"  ref={dotRef}  />
      <div className="c-ring" ref={ringRef} />
    </>
  )
}
