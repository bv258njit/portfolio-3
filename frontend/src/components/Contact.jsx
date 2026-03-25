import { useEffect, useState } from 'react'

const API_URL = import.meta.env.VITE_API_URL || ''

export default function Contact() {
  const [form,    setForm]    = useState({ name:'', company:'', email:'', message:'' })
  const [status,  setStatus]  = useState('idle') // idle | loading | success | error
  const [errMsg,  setErrMsg]  = useState('')

  useEffect(() => {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') })
    }, { threshold: 0.1 })
    document.querySelectorAll('#contact .reveal').forEach(el => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async e => {
    e.preventDefault()
    setStatus('loading')
    setErrMsg('')
    try {
      const res = await fetch(`${API_URL}/api/contact`, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify(form),
      })
      if (!res.ok) throw new Error('Server error')
      setStatus('success')
    } catch {
      setStatus('error')
      setErrMsg('Something went wrong. Please email me directly at vinnakota.nikhil@gmail.com')
    }
  }

  return (
    <section id="contact">
      <div className="sec-tag reveal">// get in touch</div>
      <h2 className="sec-title reveal">Let's <span>Connect</span></h2>

      <div className="contact-grid">
        {/* Left: info */}
        <div className="contact-info reveal">
          <h3>Open to new opportunities.</h3>
          <p>
            I'm actively looking for full-time roles in <strong>Full-Stack Engineering</strong>,{' '}
            <strong>Cloud/DevOps</strong>, or <strong>AI/ML Engineering</strong>.
            If you think I'd be a great fit for your team — I'd love to hear from you.
          </p>
          <div className="clinks">
            <a href="mailto:vinnakota.nikhil@gmail.com" className="clink">
              <div className="clink-ico">✉</div> vinnakota.nikhil@gmail.com
            </a>
            <a href="https://github.com/bv258njit" target="_blank" rel="noreferrer" className="clink">
              <div className="clink-ico">⌥</div> github.com/bv258njit
            </a>
            <a href="https://www.linkedin.com/in/nikhil-v-556250379" target="_blank" rel="noreferrer" className="clink">
              <div className="clink-ico">in</div> linkedin.com/in/nikhil-v-556250379
            </a>
            <span className="clink">
              <div className="clink-ico">📍</div> New Jersey, USA · Open to Relocate
            </span>
          </div>
        </div>

        {/* Right: form */}
        <div className="reveal reveal-delay-2">
          {status === 'success' ? (
            <div className="form-success">
              ✅ Message sent! I'll get back to you within 24 hours.
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="fg-row">
                <div className="fg">
                  <label>Name</label>
                  <input name="name" required placeholder="Jane Smith" value={form.name} onChange={handleChange} />
                </div>
                <div className="fg">
                  <label>Company</label>
                  <input name="company" placeholder="Acme Corp" value={form.company} onChange={handleChange} />
                </div>
              </div>
              <div className="fg">
                <label>Email</label>
                <input name="email" type="email" required placeholder="jane@company.com" value={form.email} onChange={handleChange} />
              </div>
              <div className="fg">
                <label>Message</label>
                <textarea name="message" required placeholder="We'd love to have you on our team..." value={form.message} onChange={handleChange} />
              </div>
              {status === 'error' && <p className="form-error">{errMsg}</p>}
              <button type="submit" className="btn-primary" style={{ width:'fit-content' }} disabled={status === 'loading'}>
                {status === 'loading' ? '⏳ Sending...' : '⚡ Send Message'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
