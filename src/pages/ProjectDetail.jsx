import { useParams, Link, useNavigate } from 'react-router-dom'
import { useEffect } from 'react'
import Nav from '../components/Nav'
import { projects } from '../data/projects'
import useReveal from '../hooks/useReveal'

// Color palette based on project
const paletteColors = {
  'dimsum-mentai-iyut': ['#F97316', '#FDE68A', '#1C1C1C', '#FFF7ED'],
  'clean-area': ['#166534', '#F5C300', '#1C1C1C', '#F0FDF4'],
  'digital-imaging': ['#0EA5E9', '#DC2626', '#F9A8D4', '#1C1C1C'],
  'pawjoy-logo': ['#0D9488', '#FFFFFF', '#0F766E', '#99F6E4'],
}

const PlaceholderImage = ({ alt, ratio, colors }) => {
  const h = ratio === 'tall' ? 280 : ratio === 'wide' ? 180 : 240
  const aspectClass = ratio === 'tall' ? 'pd-img-tall' : ratio === 'wide' ? 'pd-img-wide' : 'pd-img-sq'
  const c1 = colors?.[0] || '#e0e0e0'
  const c2 = colors?.[1] || '#f5f5f3'
  return (
    <div className={`pd-img ${aspectClass}`} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', background: `linear-gradient(135deg, ${c1}22, ${c2}33)`, borderColor: `${c1}44` }}>
      <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', justifyContent: 'center', padding: '1rem' }}>
        {(colors || []).slice(0,4).map((c, i) => (
          <div key={i} style={{ width: 28, height: 28, borderRadius: '50%', background: c, border: '2px solid var(--border)' }} />
        ))}
      </div>
      <p style={{ fontFamily: 'var(--mono)', fontSize: '0.62rem', color: 'var(--fg-subtle)', textAlign: 'center', padding: '0 1rem', letterSpacing: '0.08em' }}>{alt}</p>
    </div>
  )
}

export default function ProjectDetail({ theme, toggleTheme }) {
  const { slug } = useParams()
  const navigate = useNavigate()
  const project = projects.find(p => p.slug === slug)
  useReveal()

  if (!project) {
    return (
      <div style={{ padding: '10rem 4rem', textAlign: 'center' }}>
        <p style={{ fontFamily: 'var(--mono)', color: 'var(--fg-muted)' }}>Project not found.</p>
        <Link to="/" className="back-link" style={{ marginTop: '2rem', display: 'inline-flex' }}>← Back home</Link>
      </div>
    )
  }

  const idx = projects.findIndex(p => p.slug === slug)
  const prev = projects[idx - 1]
  const next = projects[idx + 1]
  const colors = paletteColors[slug] || project.colorPalette

  return (
    <div>
      <Nav theme={theme} toggleTheme={toggleTheme} />

      {/* Hero */}
      <div className="pd-hero">
        <Link to="/" className="back-link">← Back to work</Link>
        <p style={{ fontFamily: 'var(--mono)', fontSize: '0.68rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--fg-subtle)', marginBottom: '1rem' }}>{project.type}</p>
        <h1 className="pd-title reveal">
          {project.name.split(' ').slice(0, Math.ceil(project.name.split(' ').length / 2)).join(' ')}<br />
          <em>{project.name.split(' ').slice(Math.ceil(project.name.split(' ').length / 2)).join(' ')}</em>
        </h1>
        <div className="pd-meta reveal d1">
          <div className="pd-meta-item">
            <span className="pd-meta-label">Client</span>
            <span className="pd-meta-value">{project.client}</span>
          </div>
          <div className="pd-meta-item">
            <span className="pd-meta-label">Type</span>
            <span className="pd-meta-value">{project.type}</span>
          </div>
          <div className="pd-meta-item">
            <span className="pd-meta-label">Tools</span>
            <span className="pd-meta-value">{project.tools}</span>
          </div>
          <div className="pd-meta-item">
            <span className="pd-meta-label">Year</span>
            <span className="pd-meta-value">{project.year}</span>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="pd-body">

        {/* Color palette */}
        <div className="reveal" style={{ display: 'flex', gap: '0.5rem', marginBottom: '2.5rem', alignItems: 'center' }}>
          <span style={{ fontFamily: 'var(--mono)', fontSize: '0.62rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--fg-subtle)', marginRight: '0.75rem' }}>Palette</span>
          {colors.map((c, i) => (
            <div key={i} title={c} style={{ width: 32, height: 32, borderRadius: '50%', background: c, border: '1px solid var(--border)' }} />
          ))}
        </div>

        <div className="pd-text reveal d1">
          <p>{project.description}</p>
          <p>{project.description2}</p>
        </div>

        {/* Tags */}
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', margin: '2rem 0' }} className="reveal d2">
          {project.tags.map(t => <span key={t} className="tag">{t}</span>)}
        </div>

        {/* Images grid */}
        <div className="pd-images reveal">
          {project.images.map((img, i) => (
            <PlaceholderImage key={i} alt={img.alt} ratio={img.ratio} colors={colors} />
          ))}
        </div>

        {/* Highlights */}
        <div style={{ borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', padding: '2rem 0', display: 'flex', gap: '3rem', flexWrap: 'wrap', margin: '1rem 0' }} className="reveal">
          {project.highlights.map(h => (
            <div key={h.label}>
              <div style={{ fontFamily: 'var(--mono)', fontSize: '0.62rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--fg-subtle)', marginBottom: '0.3rem' }}>{h.label}</div>
              <div style={{ fontWeight: 500, fontSize: '0.92rem' }}>{h.value}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Prev / Next */}
      <div className="pd-nav">
        <div>
          {prev && (
            <Link to={`/project/${prev.slug}`} className="back-link">
              ← {prev.name}
            </Link>
          )}
        </div>
        <Link to="/" className="back-link">All Work</Link>
        <div>
          {next && (
            <Link to={`/project/${next.slug}`} style={{ fontFamily: 'var(--mono)', fontSize: '0.68rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--fg-muted)', transition: 'color 0.2s', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              {next.name} →
            </Link>
          )}
        </div>
      </div>

      <footer>
        <p>© 2025 Rizal M Fajarhari · Graphic Designer</p>
        <p>Jakarta, Indonesia</p>
      </footer>
    </div>
  )
}
