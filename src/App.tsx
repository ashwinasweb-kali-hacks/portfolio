import { useEffect, useState } from 'react';
import { AmbientField3D } from './components/AmbientField3D';
import { Certifications } from './components/Certifications';
import { HeroScene3D } from './components/HeroScene3D';
import { AshwinMark, TechLogo } from './components/TechLogos';
import { CERTIFICATES } from './data/certificates';
import {
  DISCIPLINES,
  PROJECT_DURATIONS,
  PROJECTS,
  STACK_LOGOS,
  type ProjectDomain,
} from './data/projects';

export function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('light');
  const [activeDisciplineIdx, setActiveDisciplineIdx] = useState(0);
  const [filter, setFilter] = useState<ProjectDomain>('all');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('.pf-reveal'));
    if (typeof IntersectionObserver === 'undefined') {
      nodes.forEach((n) => n.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        }
      },
      { threshold: 0.1 }
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, [filter]);

  const hasVerifiedCerts = CERTIFICATES.some((c) => c.status === 'verified');
  const visibleProjects =
    filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.domain === filter);

  return (
    <>
      <AmbientField3D theme={theme} />

      <div className="pf-page">
        <header className="pf-nav">
          <a className="pf-brand" href="#top">
            <AshwinMark size={28} />
            <span>Ashwin AS</span>
          </a>

          <div className="pf-nav-right">
            <nav style={{ display: 'flex', gap: 20, flexWrap: 'wrap', alignItems: 'center' }} aria-label="Primary navigation">
              <a className="pf-nav-link" href="#projects">
                <span>Projects</span>
              </a>
              {hasVerifiedCerts && (
                <a className="pf-nav-link" href="#certifications">
                  <span>Certifications</span>
                </a>
              )}
              <a
                className="pf-nav-link"
                href="https://github.com/ashwinasweb-kali-hacks"
                target="_blank"
                rel="noreferrer"
              >
                <TechLogo name="github" size={17} />
                <span>GitHub</span>
              </a>
              <a
                className="pf-nav-link"
                href="https://stardance.hackclub.com"
                target="_blank"
                rel="noreferrer"
              >
                <TechLogo name="hackclub" size={17} />
                <span>Hack Club</span>
              </a>
            </nav>

            <button
              type="button"
              className="pf-theme-btn"
              onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
            >
              {theme === 'light' ? 'Dark' : 'Light'}
            </button>
          </div>
        </header>

        <section id="top" className="pf-hero">
          <div>
            <h1 className="pf-hero-title">
              Hey, I&apos;m <span className="pf-serif">Ashwin</span>.
              <br />I engineer complete systems.
            </h1>
            <p className="pf-hero-lead">
              I combine traditional programming fundamentals with AI-assisted development and vibe
              coding — building everything from backend infrastructure, APIs, and databases to
              Android applications, cybersecurity, local AI, IoT, and embedded hardware.
            </p>

            <div className="pf-meta-row">
              <span>Student Engineer</span>
              <span>·</span>
              <span>Hack Club Stardance Grantee</span>
              <span>·</span>
              <span>India</span>
            </div>

            <div className="pf-domain-tabs" role="tablist" aria-label="Engineering focus">
              {DISCIPLINES.map((d, idx) => (
                <button
                  key={d.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeDisciplineIdx}
                  className={`pf-domain-btn ${idx === activeDisciplineIdx ? 'is-active' : ''}`}
                  onClick={() => setActiveDisciplineIdx(idx)}
                >
                  {d.title.split('&')[0].trim()}
                </button>
              ))}
            </div>
          </div>

          <HeroScene3D theme={theme} activeIdx={activeDisciplineIdx} />
        </section>

        {/* 01 / About */}
        <section className="pf-section pf-reveal" aria-labelledby="about-heading">
          <div className="pf-sec-header">
            <h2 id="about-heading" className="pf-sec-title">
              <span className="pf-sec-num">01 /</span>A few things about me
            </h2>
          </div>

          <div className="pf-about-grid">
            <div>
              <p className="pf-about-statement">
                I don&apos;t just build interfaces — I connect software, hardware, and intelligence
                into working products.
              </p>
              <p className="pf-about-body">
                I rely on core engineering fundamentals — system architecture, databases, APIs, OS
                internals, and deployment pipelines — alongside AI-assisted development and vibe
                coding. Using AI accelerates shipping while I maintain tight control over code
                quality, performance, scalability, and real-device behavior.
              </p>
              <p className="pf-about-body">
                Across Android, Linux, IoT, and local LLMs, my goal is straightforward: write
                reliable code and test it directly on physical hardware.
              </p>
            </div>

            <aside className="pf-about-card">
              <div className="pf-card-num">SYSTEMS WORKFLOW</div>
              <p className="pf-about-quote">
                &ldquo;Core architecture → APIs &amp; storage → Android &amp; embedded targets →
                verified on hardware.&rdquo;
              </p>
              <div className="pf-tag-row">
                <span className="pf-tag">Full-Stack</span>
                <span className="pf-tag">Android</span>
                <span className="pf-tag">Cybersecurity</span>
                <span className="pf-tag">Local AI</span>
                <span className="pf-tag">IoT &amp; Embedded</span>
              </div>
            </aside>
          </div>
        </section>

        {/* 02 / Stack Logos & Architecture */}
        <section className="pf-section pf-reveal" aria-labelledby="stack-heading">
          <div className="pf-sec-header">
            <h2 id="stack-heading" className="pf-sec-title">
              <span className="pf-sec-num">02 /</span>Tools &amp; Architecture
            </h2>
          </div>

          <div className="pf-logos-grid" aria-label="Technology logos">
            {STACK_LOGOS.map((item) => (
              <div key={item.key} className="pf-logo-chip">
                <TechLogo name={item.key} size={18} />
                <span>{item.label}</span>
              </div>
            ))}
          </div>

          <div className="pf-disciplines-grid">
            {DISCIPLINES.map((d, idx) => (
              <button
                key={d.id}
                type="button"
                className="pf-card-plain"
                onClick={() => {
                  setActiveDisciplineIdx(idx);
                  setFilter(d.id);
                }}
              >
                <div>
                  <div className="pf-project-top" style={{ marginBottom: 12 }}>
                    <span className="pf-card-num">{d.number}</span>
                    <div className="pf-card-icons">
                      {d.logos.map((logo) => (
                        <TechLogo key={logo} name={logo} size={16} />
                      ))}
                    </div>
                  </div>
                  <h3 className="pf-card-h3">{d.title}</h3>
                  <p className="pf-card-sub">{d.summary}</p>
                </div>

                <div className="pf-tag-row">
                  {d.stack.map((s) => (
                    <span key={s} className="pf-tag">
                      {s}
                    </span>
                  ))}
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* 03 / Things I've Built (Photos + Logos) */}
        <section id="projects" className="pf-section pf-reveal" aria-labelledby="projects-heading">
          <div className="pf-sec-header">
            <h2 id="projects-heading" className="pf-sec-title">
              <span className="pf-sec-num">03 /</span>Things I&apos;ve Built
            </h2>

            <div className="pf-filter-bar" role="tablist" aria-label="Filter projects">
              {(
                [
                  ['all', 'All'],
                  ['android', 'Android'],
                  ['ai', 'AI'],
                  ['hardware', 'Hardware'],
                  ['systems', 'Systems'],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={filter === id}
                  className={`pf-domain-btn ${filter === id ? 'is-active' : ''}`}
                  onClick={() => setFilter(id)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="pf-projects-grid">
            {visibleProjects.map((p) => (
              <a
                key={p.id}
                href={p.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="pf-project-card"
              >
                <div className="pf-project-media">
                  <img src={p.image} alt={p.imageAlt} loading="lazy" />
                </div>

                <div className="pf-project-body">
                  <div>
                    <div className="pf-project-top" style={{ marginBottom: 10 }}>
                      <div className="pf-card-icons">
                        {p.techIcons.map((icon) => (
                          <TechLogo key={icon} name={icon} size={16} />
                        ))}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        {p.hours && <span className="pf-project-badge">⏱ {p.hours}</span>}
                        {p.badge && <span className="pf-project-badge">{p.badge}</span>}
                        <span className="pf-project-arrow" aria-hidden="true">
                          ↗
                        </span>
                      </div>
                    </div>

                    <h3 className="pf-card-h3">{p.title}</h3>
                    <p
                      className="pf-card-sub"
                      style={{ color: 'var(--pf-text)', fontWeight: 500, marginBottom: 6 }}
                    >
                      {p.tagline}
                    </p>
                    <p className="pf-card-sub">{p.description}</p>
                  </div>

                  <div className="pf-tag-row">
                    {p.tags.map((t) => (
                      <span key={t} className="pf-tag">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </a>
            ))}
          </div>

          <div className="pf-durations">
            <div className="pf-durations-head">
              <h3 className="pf-card-h3">Project durations</h3>
              <span className="pf-card-num">Tracked with Hackatime</span>
            </div>
            <ul className="pf-durations-list">
              {PROJECT_DURATIONS.map((d) => (
                <li key={d.name} className="pf-duration-row">
                  <span className="pf-duration-name">{d.name}</span>
                  <span className="pf-duration-time">{d.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 04 / Verified Certifications (hidden until at least 1 verified credential exists) */}
        {hasVerifiedCerts && <Certifications />}

        {/* Connect */}
        <section className="pf-section pf-reveal" aria-labelledby="connect-heading">
          <div className="pf-connect-box">
            <div>
              <h2 id="connect-heading" className="pf-sec-title" style={{ marginBottom: 8 }}>
                Connect with me.
              </h2>
              <p className="pf-card-sub">
                Open to collaborating on full-stack systems, Android tools, local AI, and hardware
                builds.
              </p>
            </div>

            <div className="pf-cta-row">
              <a
                className="pf-btn-primary"
                href="https://github.com/ashwinasweb-kali-hacks"
                target="_blank"
                rel="noreferrer"
              >
                <TechLogo name="github" size={16} />
                <span>GitHub</span>
              </a>
              <a
                className="pf-btn-ghost"
                href="https://stardance.hackclub.com"
                target="_blank"
                rel="noreferrer"
              >
                <TechLogo name="hackclub" size={16} />
                <span>Hack Club</span>
              </a>
            </div>
          </div>
        </section>

        <footer className="pf-footer">
          <span>2026 · Built by Ashwin AS</span>
          <span>React · TypeScript · Three.js</span>
        </footer>
      </div>
    </>
  );
}

export default App;
