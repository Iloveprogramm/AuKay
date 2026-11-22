import './App.css'

function App() {
  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-inner">
          <div className="logo">AUKAY</div>
          <nav>
            <a href="#about">About</a>
            <a href="#work">Work</a>
            <a href="#services">Services</a>
            <a href="#areas">Areas</a>
          </nav>
          <a href="#contact" className="nav-cta">Enquire</a>
        </div>
      </header>

      {/* Hero */}
      <section className="hero">
        <div className="hero-text">
          <p className="hero-eyebrow">Sydney · Eastern & Northern Suburbs</p>
          <h1>Painting for<br />considered<br />homes.</h1>
          <p className="hero-desc">
            We paint new apartments, houses and duplexes across Sydney’s Eastern Suburbs and North Shore. 
            Most of our work is with builders on new projects, and with homeowners on renovations.
          </p>
          <a href="#work" className="text-link">View selected work →</a>
        </div>
        <div className="hero-image">
          <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80" alt="Refined home exterior" />
        </div>
      </section>

      {/* About */}
      <section id="about" className="about">
        <div className="about-inner">
          <p className="section-label">About Aukay</p>
          <h2>A small team focused on residential painting.</h2>
          <div className="about-text">
            <p>
              Aukay works primarily on new residential projects — high-end apartments, houses and duplexes — as well as renovations of existing homes. 
              We are based in Sydney and focus on the Eastern Suburbs and the North Shore.
            </p>
            <p>
              Much of our new-build work is done in coordination with builders. We also take on renovation projects directly with homeowners, 
              where the condition of existing surfaces requires more careful assessment and preparation.
            </p>
            <p>
              We keep the number of projects limited so that each one receives proper attention, from the first site visit through to the final clean-up.
            </p>
          </div>
        </div>
      </section>

      {/* Clients & Materials */}
      <section className="clients">
        <div className="clients-inner">
          <p className="section-label">Clients & Materials</p>
          <div className="clients-grid">
            <div className="client-block">
              <div className="logo-wrapper">
                <div className="lords-logo">
                  <span>LG</span>
                </div>
              </div>
              <h3>Current Project</h3>
              <p className="client-name">Lords Group</p>
              <p>Three-level apartment building in Bondi Junction. Full interior painting package for a new residential development.</p>
            </div>
            <div className="client-block">
              <div className="logo-wrapper">
                <img 
                  src="https://upload.wikimedia.org/wikipedia/en/7/71/Dulux.png" 
                  alt="Dulux" 
                  className="dulux-logo"
                />
              </div>
              <h3>Paint Systems</h3>
              <p className="client-name">Dulux</p>
              <p>We use Dulux products across our projects. Systems are selected according to the substrate, location and required durability.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Selected Work */}
      <section id="work" className="work">
        <div className="work-header">
          <h2>Selected Work</h2>
          <p>Examples of recent projects in Bondi Junction, Rose Bay and the North Shore.</p>
        </div>
        <div className="work-grid">
          <div className="work-item large">
            <img src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1400&q=80" alt="Apartment project" />
            <div className="work-caption">
              <span>New Apartment · Bondi Junction</span>
              <span>Full interior package</span>
            </div>
          </div>
          <div className="work-item">
            <img src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80" alt="House interior" />
            <div className="work-caption">
              <span>New House · Rose Bay</span>
              <span>Interior & exterior</span>
            </div>
          </div>
          <div className="work-item">
            <img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80" alt="Duplex" />
            <div className="work-caption">
              <span>Duplex · North Shore</span>
              <span>New build</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="services">
        <p className="section-label">What We Do</p>
        <div className="service-list">
          <div className="service-row">
            <span className="service-num">01</span>
            <h3>New Apartment Painting</h3>
            <p>Full interior packages for medium and high-density apartments. We work to the builder’s programme and specification, with clean site practices.</p>
          </div>
          <div className="service-row">
            <span className="service-num">02</span>
            <h3>New Houses & Duplexes</h3>
            <p>Complete interior and exterior painting for new residential builds. Includes walls, ceilings, trim, doors and external surfaces.</p>
          </div>
          <div className="service-row">
            <span className="service-num">03</span>
            <h3>Home Renovations</h3>
            <p>Repainting existing homes. We assess the current condition of surfaces, carry out necessary repairs, and apply finishes suited to older properties.</p>
          </div>
          <div className="service-row">
            <span className="service-num">04</span>
            <h3>Exterior Painting</h3>
            <p>Exterior work on houses, duplexes and apartment buildings. Preparation and coating systems chosen for Sydney’s coastal environment.</p>
          </div>
        </div>
      </section>

      {/* Who we work with */}
      <section className="who">
        <div className="who-inner">
          <p className="section-label">Who We Work With</p>
          <div className="who-grid">
            <div>
              <h3>Builders</h3>
              <p>On new apartment, house and duplex projects. We coordinate timing with the construction programme and deliver finishes that meet the specification.</p>
            </div>
            <div>
              <h3>Homeowners</h3>
              <p>On renovations of existing homes. We discuss the scope, assess the surfaces, and work in a way that minimises disruption to daily life.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Areas */}
      <section id="areas" className="areas">
        <div className="areas-inner">
          <p className="section-label">Where We Work</p>
          <h2>Eastern Suburbs<br />& North Shore</h2>
          <p className="areas-intro">
            Most of our projects are in the Eastern Suburbs and the Northern Suburbs of Sydney, 
            particularly medium and high-density apartments as well as houses and duplexes.
          </p>
          <div className="area-columns">
            <div>
              <h3>Eastern Suburbs</h3>
              <ul>
                <li>Bondi Junction</li>
                <li>Rose Bay</li>
                <li>Double Bay</li>
                <li>Vaucluse</li>
                <li>Bellevue Hill</li>
                <li>Woollahra</li>
                <li>Paddington</li>
              </ul>
            </div>
            <div>
              <h3>Northern Suburbs</h3>
              <ul>
                <li>North Sydney</li>
                <li>Crows Nest</li>
                <li>St Leonards</li>
                <li>Chatswood</li>
                <li>Lane Cove</li>
                <li>Mosman</li>
                <li>Neutral Bay</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="contact">
        <div className="contact-inner">
          <h2>Discuss your project.</h2>
          <p>Whether you are a builder planning a new development or a homeowner considering a renovation, we are happy to talk through the scope.</p>
          <div className="contact-details">
            <a href="tel:0450244209">0450 244 209</a>
            <a href="mailto:info@aukay.com.au">info@aukay.com.au</a>
          </div>
          <p className="contact-note">Eastern Suburbs · North Shore</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-inner">
          <span>AUKAY</span>
          <span>© 2026</span>
        </div>
      </footer>
    </div>
  )
}

export default App