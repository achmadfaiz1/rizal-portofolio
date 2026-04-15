import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import Home from './pages/Home'
import ProjectDetail from './pages/ProjectDetail'
import './index.css'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

function Cursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 })
  const [ring, setRing] = useState({ x: -100, y: -100 })
  const [hovered, setHovered] = useState(false)

  useEffect(() => {
    const mv = e => { setPos({ x: e.clientX, y: e.clientY }); setTimeout(() => setRing({ x: e.clientX, y: e.clientY }), 60) }
    const hi = () => setHovered(true); const lo = () => setHovered(false)
    window.addEventListener('mousemove', mv)
    const els = document.querySelectorAll('a,button')
    els.forEach(el => { el.addEventListener('mouseenter', hi); el.addEventListener('mouseleave', lo) })
    return () => window.removeEventListener('mousemove', mv)
  }, [])

  return (
    <>
      <div className="cur-dot" style={{ left: pos.x, top: pos.y }} />
      <div className={`cur-ring${hovered ? ' hover' : ''}`} style={{ left: ring.x, top: ring.y }} />
    </>
  )
}

export default function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light')
  useEffect(() => { document.documentElement.setAttribute('data-theme', theme); localStorage.setItem('theme', theme) }, [theme])
  const toggle = () => setTheme(t => t === 'dark' ? 'light' : 'dark')

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Cursor />
      <Routes>
        <Route path="/" element={<Home theme={theme} toggleTheme={toggle} />} />
        <Route path="/project/:slug" element={<ProjectDetail theme={theme} toggleTheme={toggle} />} />
      </Routes>
    </BrowserRouter>
  )
}
