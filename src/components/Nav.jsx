import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Nav({ theme, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setOpen(false) }, [pathname])

  const scrollTo = (id) => {
    setOpen(false)
    if (pathname !== '/') { window.location.href = `/#${id}`; return }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <nav className={scrolled ? 'scrolled' : ''}>
        <Link to="/" className="nav-logo">rizal.mf</Link>

        <ul className="nav-links">
          <li><a href="#work" onClick={e => { e.preventDefault(); scrollTo('work') }}>Work</a></li>
          <li><a href="#about" onClick={e => { e.preventDefault(); scrollTo('about') }}>About</a></li>
          <li><a href="#contact" onClick={e => { e.preventDefault(); scrollTo('contact') }}>Contact</a></li>
        </ul>

        <div className="nav-right">
          <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'dark' ? '○' : '●'}
          </button>
          <a href="/rizal-portfolio.pdf" download className="btn-pill">
            ↓ Resume
          </a>
        </div>

        <button className={`hamburger${open ? ' open' : ''}`} onClick={() => setOpen(o => !o)} aria-label="Menu">
          <span /><span /><span />
        </button>
      </nav>

      <div className={`mobile-menu${open ? ' open' : ''}`}>
        <a onClick={() => scrollTo('work')} style={{cursor:'pointer'}}>Work</a>
        <a onClick={() => scrollTo('about')} style={{cursor:'pointer'}}>About</a>
        <a onClick={() => scrollTo('contact')} style={{cursor:'pointer'}}>Contact</a>
        <div className="mobile-menu-actions">
          <a href="/rizal-portfolio.pdf" download className="btn-pill">↓ Download Resume</a>
          <a href="/rizal-portfolio.pdf" download className="btn-pill">↓ Download Portfolio</a>
        </div>
      </div>
    </>
  )
}
