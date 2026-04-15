import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Nav from '../components/Nav'
import { projects } from '../data/projects'
import useReveal from '../hooks/useReveal'

const skills = ['Social Media Design', 'Branding', 'Digital Imaging', 'Logo Design', 'Adobe Illustrator', 'Adobe Photoshop', 'Figma', 'Canva', 'HRIS', 'Analytical Thinking', 'Problem Solving', 'Creative Direction']

const marqueeItems = ['Social Media Design', 'Branding', 'Digital Imaging', 'Logo Design', 'HRIS Consultant', 'Graphic Design', 'Visual Storytelling', 'Adobe Suite']

const ColorSwatch = ({ color }) => (
  <div title={color} style={{ width: 20, height: 20, borderRadius: '50%', background: color, border: '1px solid var(--border)', flexShrink: 0 }} />
)

export default function Home({ theme, toggleTheme }) {
  useReveal()

  return (
    <div>
      <Nav theme={theme} toggleTheme={toggleTheme} />

      {/* Hero */}
      <section className="hero" id="hero">
        <div className="available-badge">
          <span className="available-dot" />
          Open to Internship Opportunities
        </div>
        <h1 className="hero-title reveal">
          Rizal M.<br /><em>Fajarhari</em>
        </h1>
        <div className="hero-sub">
          <p className="hero-desc reveal d1">
            HRIS Consultant with a passion for graphic design. Analytical mind meets creative vision — crafting visual identities and social media content that connects brands with people.
          </p>
          <div className="hero-meta reveal d2">
            <span>Jakarta, Indonesia</span>
            <span>HRIS Consultant</span>
            <span>Graphic Designer</span>
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div className="marquee-wrap">
        <div className="marquee-track">
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="marquee-item">
              {item}
              <span className="marquee-dot" />
            </span>
          ))}
        </div>
      </div>

      {/* Work */}
      <section id="work">
        <div className="section-label reveal">Selected Work</div>
        <div className="work-grid">
          {projects.map((p, i) => (
            <Link
              key={p.slug}
              to={`/project/${p.slug}`}
              className={`project-row reveal${i > 0 ? ` d${Math.min(i, 4)}` : ''}`}
            >
              <span className="p-num">{p.num}</span>
              <div className="p-info">
                <span className="p-client">{p.client} · {p.year}</span>
                <span className="p-name">{p.name}</span>
                <div className="p-tags">
                  {p.tags.map(t => <span key={t} className="tag">{t}</span>)}
                </div>
              </div>
              <span className="p-arrow">↗</span>
            </Link>
          ))}
        </div>

        <div style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid var(--border)' }}>
          <p className="reveal" style={{ fontFamily: 'var(--mono)', fontSize: '0.72rem', color: 'var(--fg-muted)', letterSpacing: '0.08em', marginBottom: '1rem' }}>
            Also available
          </p>
          <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }} className="reveal d1">
            <a href="/rizal-portfolio.pdf" download className="btn-pill">↓ Download Portfolio PDF</a>
            <a href="/rizal-portfolio.pdf" download className="btn-pill">↓ Download Resume</a>
          </div>
        </div>
      </section>

      <div style={{ height: '1px', background: 'var(--border)', margin: '0 clamp(1.5rem,5vw,4rem)' }} />

      {/* About */}
      <section id="about">
        <div className="section-label reveal">About</div>
        <div className="about-grid">
          <div>
            <div className="about-text reveal">
              <p>
                <strong>Informatics graduate turned HRIS Consultant</strong>, currently pursuing a deep passion for graphic design through the Tempat Belajar Career Accelerator Bootcamp (Batch #23).
              </p>
              <p>
                My background in tech and people systems gives me a unique perspective: I approach design problems analytically, thinking about systems and outcomes — not just aesthetics.
              </p>
              <p>
                I work across <strong>social media design</strong>, <strong>branding</strong>, <strong>digital imaging</strong>, and <strong>logo design</strong>. Every project I take on is about telling a brand's story visually — making it memorable, consistent, and human.
              </p>
              <p>
                I'm actively looking for <strong>internship opportunities</strong> in graphic design to translate bootcamp skills into real-world creative impact.
              </p>
            </div>
          </div>

          <div className="about-right">
            <div className="list-block reveal d1">
              <div className="list-label">Education</div>
              <div className="list-item">
                <div>
                  <div className="li-main">Tempat Belajar</div>
                  <div className="li-sub">Graphic Design Career Accelerator · Batch #23</div>
                </div>
                <span className="li-year">2025–2026</span>
              </div>
              <div className="list-item">
                <div>
                  <div className="li-main">Universitas Indraprasta PGRI</div>
                  <div className="li-sub">Informatics Engineering · GPA 3.45</div>
                </div>
                <span className="li-year">2015–2017</span>
              </div>
            </div>

            <div className="list-block reveal d2">
              <div className="list-label">Tools</div>
              <div className="list-item"><div className="li-main">Adobe Illustrator</div><span className="li-year">Vector</span></div>
              <div className="list-item"><div className="li-main">Adobe Photoshop</div><span className="li-year">Raster</span></div>
              <div className="list-item"><div className="li-main">Figma</div><span className="li-year">UI/UX</span></div>
              <div className="list-item"><div className="li-main">Canva</div><span className="li-year">Social</span></div>
            </div>

            <div className="reveal d3">
              <div className="list-label" style={{ fontFamily: 'var(--mono)', fontSize: '0.65rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--fg-subtle)', marginBottom: '1rem' }}>Skills</div>
              <div className="skills-cloud">
                {skills.map(s => <span key={s} className="skill-pill">{s}</span>)}
              </div>
            </div>
          </div>
        </div>
      </section>

      <div style={{ height: '1px', background: 'var(--border)', margin: '0 clamp(1.5rem,5vw,4rem)' }} />

      {/* Contact */}
      <section id="contact">
        <div className="section-label reveal">Contact</div>
        <div className="contact-inner">
          <div>
            <h2 className="contact-cta reveal">
              Let's create<br /><em>something great.</em>
            </h2>
            <p className="contact-email reveal d1">rizalmaulanafajarhari@yahoo.co.id</p>
          </div>
          <div className="contact-links reveal d2">
            <a href="mailto:rizalmaulanafajarhari@yahoo.co.id" className="c-link">
              <span className="c-link-label">✉ Email</span>
              <span className="c-link-arrow">↗</span>
            </a>
            <a href="tel:+6285881028504" className="c-link">
              <span className="c-link-label">✆ 0858-810-28504</span>
              <span className="c-link-arrow">↗</span>
            </a>
            <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" className="c-link">
              <span className="c-link-label">◎ Instagram</span>
              <span className="c-link-arrow">↗</span>
            </a>
            <a href="/rizal-portfolio.pdf" download className="c-link">
              <span className="c-link-label">↓ Download Portfolio</span>
              <span className="c-link-arrow">↗</span>
            </a>
          </div>
        </div>
      </section>

      <footer>
        <p>© 2025 Rizal M Fajarhari · Graphic Designer</p>
        <p>Jakarta, Indonesia</p>
      </footer>
    </div>
  )
}
