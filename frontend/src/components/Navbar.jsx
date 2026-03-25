import { useTheme } from '../App'

export default function Navbar() {
  const { dark, setDark } = useTheme()

  return (
    <nav className="nav">
      <a href="#hero" className="nav-logo">
        N<em>V</em>&thinsp;<span style={{ color: 'var(--text-muted)', fontWeight: 300 }}>|</span>&thinsp;
        <span style={{ color: 'var(--text-secondary)', fontSize: '.78rem' }}>Portfolio</span>
      </a>

      <ul className="nav-links">
        {['about','skills','experience','projects','contact'].map(s => (
          <li key={s}><a href={`#${s}`}>{s.charAt(0).toUpperCase() + s.slice(1)}</a></li>
        ))}
      </ul>

      <button className="theme-btn" onClick={() => setDark(d => !d)}>
        <span>{dark ? '☀️' : '🌙'}</span>
        <span style={{ fontSize: '.78rem' }}>{dark ? 'Light' : 'Dark'}</span>
      </button>
    </nav>
  )
}
