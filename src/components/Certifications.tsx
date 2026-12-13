import { useMemo, useState } from 'react';
import {
  CERT_CATEGORIES,
  CERTIFICATES,
  type CertCategory,
} from '../data/certificates';

const INITIAL_VISIBLE_COUNT = 6;

export function Certifications() {
  const [category, setCategory] = useState<CertCategory>('all');
  const [query, setQuery] = useState('');
  const [showAll, setShowAll] = useState(false);

  const verifiedCount = useMemo(
    () => CERTIFICATES.filter((c) => c.status === 'verified').length,
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return CERTIFICATES.filter((c) => {
      if (category !== 'all' && c.category !== category) return false;
      if (!q) return true;
      return (
        c.title.toLowerCase().includes(q) ||
        c.issuer.toLowerCase().includes(q) ||
        c.skills.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [category, query]);

  const isFiltered = category !== 'all' || query.trim().length > 0;
  const visible =
    showAll || isFiltered ? filtered : filtered.slice(0, INITIAL_VISIBLE_COUNT);

  return (
    <section
      id="certifications"
      className="pf-section pf-reveal"
      aria-labelledby="certs-heading"
    >
      <div className="pf-sec-header">
        <div>
          <h2 id="certs-heading" className="pf-sec-title">
            <span className="pf-sec-num">04 /</span>Certifications &amp; Skill Tracks
          </h2>
          <p className="pf-cert-summary">
            {CERTIFICATES.length} curated industry tracks · {verifiedCount} verified ·{' '}
            {CERTIFICATES.length - verifiedCount} active exam targets
          </p>
        </div>

        <input
          type="search"
          className="pf-cert-search"
          placeholder="Filter by issuer, security, Python, AWS..."
          aria-label="Search certifications"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div
        className="pf-filter-bar"
        role="tablist"
        aria-label="Filter certifications"
        style={{ marginBottom: 20 }}
      >
        {CERT_CATEGORIES.map((cat) => {
          const count =
            cat.id === 'all'
              ? CERTIFICATES.length
              : CERTIFICATES.filter((c) => c.category === cat.id).length;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={category === cat.id}
              className={`pf-domain-btn ${category === cat.id ? 'is-active' : ''}`}
              onClick={() => setCategory(cat.id)}
            >
              {cat.label} ({count})
            </button>
          );
        })}
      </div>

      {visible.length === 0 ? (
        <div className="pf-about-card">
          <p className="pf-card-sub">No certification tracks match &ldquo;{query}&rdquo;.</p>
        </div>
      ) : (
        <div className="pf-certs-grid">
          {visible.map((cert) => {
            const isVerified = cert.status === 'verified';
            return (
              <article key={cert.id} className="pf-cert-card">
                <div>
                  <div className="pf-cert-top">
                    <div className="pf-cert-issuer-wrap">
                      <img
                        src={cert.badgeImage}
                        alt={`${cert.issuer} badge`}
                        className="pf-cert-badge"
                        loading="lazy"
                      />
                      <div>
                        <div className="pf-cert-issuer">{cert.issuer}</div>
                        <div className="pf-cert-date">{cert.issueDate}</div>
                      </div>
                    </div>

                    <span
                      className={`pf-cert-status ${isVerified ? 'is-verified' : ''}`}
                    >
                      {isVerified ? 'Verified ✓' : 'Target'}
                    </span>
                  </div>

                  <h3 className="pf-card-h3" style={{ marginTop: 12 }}>
                    {cert.title}
                  </h3>

                  <div className="pf-cert-id">
                    {isVerified ? `ID: ${cert.credentialId}` : `Status: ${cert.credentialId}`}
                  </div>
                </div>

                <div className="pf-cert-foot">
                  <div className="pf-tag-row">
                    {cert.skills.map((skill) => (
                      <span key={skill} className="pf-tag">
                        {skill}
                      </span>
                    ))}
                  </div>

                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="pf-cert-verify"
                  >
                    <span>{isVerified ? 'Verify Credential' : 'Open Track'}</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {!isFiltered && filtered.length > INITIAL_VISIBLE_COUNT && (
        <div style={{ marginTop: 22, display: 'flex', justifyContent: 'center' }}>
          <button
            type="button"
            className="pf-btn-ghost"
            onClick={() => setShowAll((prev) => !prev)}
          >
            {showAll
              ? `Show Top ${INITIAL_VISIBLE_COUNT}`
              : `Show All ${filtered.length} Certification & Security Tracks`}
          </button>
        </div>
      )}
    </section>
  );
}

