import './App.css'

function App() {
  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <a href="#" className="logo">
            <img src="/logo.png" alt="Aukay Prime" />
            <div className="logo-text">
              <span className="logo-name">AUKAY PRIME</span>
              <span className="logo-tag">SERVING WITH PRECISION</span>
            </div>
          </a>
          <nav>
            <a href="#about">About</a>
            <a href="#work">Work</a>
            <a href="#services">Services</a>
          </nav>
          <a href="#quote" className="nav-cta">Enquire</a>
        </div>
      </header>

      <section className="hero">
        <div className="hero-content">
          <p className="hero-eyebrow">Eastern Suburbs · North Shore</p>
          <h1>Painting,<br />considered.</h1>
          <p className="hero-desc">
            Aukay Prime works with builders and homeowners on new apartments, houses and renovations across Sydney’s Eastern Suburbs and North Shore.
          </p>
          <div className="hero-meta">
            <span>Dulux Systems</span>
            <span>Limited Projects</span>
            <span>Bondi Junction · Rose Bay</span>
          </div>
        </div>
        <div className="hero-image">
          <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80" alt="Architectural home" />
          <div className="hero-image-caption">Lords Group · Bondi Junction</div>
        </div>
      </section>

      <section id="about" className="intro">
        <div className="intro-inner">
          <div className="intro-left">
            <p className="section-label">About</p>
            <h2>A small studio focused on residential work of a certain standard.</h2>
          </div>
          <div className="intro-right">
            <p>
              We paint new apartments, houses and duplexes, and take on carefully selected renovations. Most new-build work is done in coordination with builders. Renovation projects are taken directly with homeowners.
            </p>
            <p>
              Projects are limited so that preparation, application and final clean-up receive proper attention. We use Dulux systems selected for the surface and location.
            </p>
          </div>
        </div>
      </section>

      <section className="clients">
        <div className="clients-inner">
          <p className="section-label">Clients</p>
          <div className="clients-row">
            <div className="client">
              <div className="client-logo lords">LG</div>
              <div>
                <h3>Lords Group</h3>
                <p>Three-level apartment · Bondi Junction · In progress</p>
              </div>
            </div>
            <div className="client">
              <img src="https://upload.wikimedia.org/wikipedia/en/7/71/Dulux.png" alt="Dulux" className="dulux-logo" />
              <div>
                <h3>Dulux</h3>
                <p>Paint systems used across all projects</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="process">
        <div className="process-inner">
          <p className="section-label">Process</p>
          <h2>How a project runs</h2>
          <div className="timeline">
            <div className="timeline-item">
              <span className="timeline-num">01</span>
              <div>
                <h3>Site assessment</h3>
                <p>We visit the site, review the specification, and confirm surface conditions and programme requirements.</p>
              </div>
            </div>
            <div className="timeline-item">
              <span className="timeline-num">02</span>
              <div>
                <h3>Protection & preparation</h3>
                <p>Floors, fixtures and finished areas are protected. Surfaces are cleaned, repaired and sanded as required.</p>
              </div>
            </div>
            <div className="timeline-item">
              <span className="timeline-num">03</span>
              <div>
                <h3>Primer</h3>
                <p>Primer is applied according to the substrate and the specified system. This stage ensures proper adhesion for the finish coats.</p>
              </div>
            </div>
            <div className="timeline-item">
              <span className="timeline-num">04</span>
              <div>
                <h3>Finish coats</h3>
                <p>Finish coats are applied in the specified number and sheen. Edges, corners and details are cut in carefully.</p>
              </div>
            </div>
            <div className="timeline-item">
              <span className="timeline-num">05</span>
              <div>
                <h3>Inspection & handover</h3>
                <p>The work is inspected against the specification. Touch-ups are completed and the site is left clean.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="video-section">
        <div className="video-inner">
          <p className="section-label">On Site</p>
          <div className="video-placeholder">
            <div className="video-play">▶</div>
            <p>Project walkthrough · Bondi Junction</p>
          </div>
          <p className="video-note">Video coming soon.</p>
        </div>
      </section>

      <section id="work" className="work">
        <div className="work-header">
          <p className="section-label">Selected Work</p>
          <h2>Recent projects</h2>
        </div>
        <div className="work-main">
          <div className="work-featured">
            <img src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=80" alt="Bondi Junction apartment" />
            <div className="work-info">
              <span>New Apartment</span>
              <h3>Bondi Junction</h3>
              <p>Full interior package · Lords Group</p>
            </div>
          </div>
          <div className="work-secondary">
            <div className="work-card">
              <img src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80" alt="Rose Bay house" />
              <div className="work-info">
                <span>New House</span>
                <h3>Rose Bay</h3>
              </div>
            </div>
            <div className="work-card">
              <img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80" alt="North Shore duplex" />
              <div className="work-info">
                <span>Duplex</span>
                <h3>North Shore</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="approach">
        <div className="approach-inner">
          <p className="section-label">Approach</p>
          <div className="approach-grid">
            <div>
              <span>01</span>
              <h3>New builds</h3>
              <p>Coordinated with builders on apartments, houses and duplexes. Finishes delivered to specification with clean site practice.</p>
            </div>
            <div>
              <span>02</span>
              <h3>Renovations</h3>
              <p>Existing homes assessed for surface condition. Necessary repairs completed before finishing, with minimal disruption.</p>
            </div>
            <div>
              <span>03</span>
              <h3>Exterior</h3>
              <p>Systems selected for Sydney’s coastal conditions. Thorough preparation on houses, duplexes and apartment buildings.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="services">
        <div className="services-inner">
          <p className="section-label">Services</p>
          <div className="service-item">
            <div>
              <h3>New Apartment Painting</h3>
              <p>Full interior packages for medium and high-density apartments.</p>
            </div>
            <span>→</span>
          </div>
          <div className="service-item">
            <div>
              <h3>New Houses & Duplexes</h3>
              <p>Complete interior and exterior for new residential builds.</p>
            </div>
            <span>→</span>
          </div>
          <div className="service-item">
            <div>
              <h3>Home Renovations</h3>
              <p>Repainting and refinishing of existing homes with careful preparation.</p>
            </div>
            <span>→</span>
          </div>
          <div className="service-item">
            <div>
              <h3>Exterior Painting</h3>
              <p>Weather-appropriate systems for coastal Sydney conditions.</p>
            </div>
            <span>→</span>
          </div>
        </div>
      </section>

      <section id="areas" className="areas">
        <div className="areas-inner">
          <div>
            <p className="section-label">Locations</p>
            <h2>Eastern Suburbs<br />& North Shore</h2>
          </div>
          <div className="areas-list">
            <div>
              <h4>Eastern</h4>
              <p>Bondi Junction · Rose Bay · Double Bay · Vaucluse · Bellevue Hill · Woollahra</p>
            </div>
            <div>
              <h4>Northern</h4>
              <p>North Sydney · Crows Nest · St Leonards · Chatswood · Lane Cove · Mosman</p>
            </div>
          </div>
        </div>
      </section>

      <section id="quote" className="quote">
        <div className="quote-inner">
          <p className="section-label">Request a Quote</p>
          <h2>Email us the details.</h2>
          <p className="quote-intro">
            For a quote, send an email with the following information. We'll respond within one business day.
          </p>
          <ul className="quote-list">
            <li>Your name and contact number</li>
            <li>Project address or suburb</li>
            <li>Type of work (new apartment, house, renovation, exterior)</li>
            <li>Approximate size or number of rooms</li>
            <li>Preferred timing</li>
            <li>Any relevant photos or plans</li>
          </ul>
          <div className="quote-contact">
            <a href="mailto:info@aukayprime.com.au" className="quote-email">
              info@aukayprime.com.au
            </a>
            <a href="tel:0450244209" className="quote-phone">
              0450 244 209
            </a>
          </div>
          <p className="quote-note">Builders and homeowners · Limited availability</p>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-left">
            <span className="footer-logo">AUKAY PRIME</span>
            <span className="footer-legal">AUKAY PRIME PTY LTD · ABN 81 704 496 079 · GST Registered</span>
          </div>
          <div className="footer-social">
            <a href="https://www.instagram.com/aukayprime" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="2" y="2" width="20" height="20" rx="5"/>
                <circle cx="12" cy="12" r="4"/>
                <circle cx="18" cy="6" r="1" fill="currentColor"/>
              </svg>
            </a>
            <a href="https://www.facebook.com/aukayprime" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
              </svg>
            </a>
            <a href="https://www.xiaohongshu.com/user/profile/aukayprime" target="_blank" rel="noopener noreferrer" aria-label="Xiaohongshu">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19.5 3h-15A1.5 1.5 0 0 0 3 4.5v15A1.5 1.5 0 0 0 4.5 21h15a1.5 1.5 0 0 0 1.5-1.5v-15A1.5 1.5 0 0 0 19.5 3zM12 17.5a5.5 5.5 0 1 1 0-11 5.5 5.5 0 0 1 0 11zm6.5-10a1 1 0 1 1 0-2 1 1 0 0 1 0 2z"/>
                <circle cx="12" cy="12" r="3.5"/>
              </svg>
            </a>
          </div>
          <span>Sydney · 2026</span>
        </div>
      </footer>
    </div>
  )
}

export default App