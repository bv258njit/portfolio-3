import { useState, useEffect, createContext, useContext } from 'react'
import NeuralCanvas  from './components/NeuralCanvas'
import Cursor        from './components/Cursor'
import Navbar        from './components/Navbar'
import Hero          from './components/Hero'
import StatsBar      from './components/StatsBar'
import About         from './components/About'
import Skills        from './components/Skills'
import Experience    from './components/Experience'
import Projects      from './components/Projects'
import Exploring     from './components/Exploring'
import Certifications from './components/Certifications'
import Contact       from './components/Contact'
import Footer        from './components/Footer'
import EasterEgg     from './components/EasterEgg'

// ── Theme Context ─────────────────────────────────────────────
export const ThemeContext = createContext()
export const useTheme = () => useContext(ThemeContext)

export default function App() {
  const [dark, setDark] = useState(true)
  const [eggOpen, setEggOpen] = useState(false)
  const [typed, setTyped] = useState('')

  // Apply theme to <html>
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', dark ? 'dark' : 'light')
  }, [dark])

  // Easter egg: type "hirenikhil" anywhere on the page
  useEffect(() => {
    const handler = (e) => {
      const next = (typed + e.key).slice(-12).toLowerCase()
      setTyped(next)
      if (next.includes('hirenikhil')) {
        setEggOpen(true)
        setTyped('')
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [typed])

  return (
    <ThemeContext.Provider value={{ dark, setDark }}>
      <Cursor />
      <NeuralCanvas />
      <EasterEgg open={eggOpen} onClose={() => setEggOpen(false)} />

      <Navbar />
      <main>
        <Hero />
        <StatsBar />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Exploring />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </ThemeContext.Provider>
  )
}
