import { useState } from 'react'
import './App.css'

import mariposa1 from './assets/projects/mariposa/01-facade.jpg'
import mariposa2 from './assets/projects/mariposa/02-stair.jpg'
import mariposa3 from './assets/projects/mariposa/03-exterior.jpg'
import mariposa4 from './assets/projects/mariposa/04-kitchen.jpg'
import mariposa5 from './assets/projects/mariposa/05-living-view.jpg'
import mariposa6 from './assets/projects/mariposa/06-interior.jpg'
import mariposa7 from './assets/projects/mariposa/07-building.jpg'
import mariposa8 from './assets/projects/mariposa/08-hallway.jpg'
import mariposa9 from './assets/projects/mariposa/09-exterior-2.jpg'

import avra1 from './assets/projects/avra/01-exterior.jpg'

const projects = [
  {
    id: 'avra',
    title: 'Avra',
    location: 'Bondi Beach',
    type: 'New Apartment',
    status: 'In Progress',
    images: [avra1],
    intro: `Avra is a new residential development at Bondi Beach. Aukay Prime is currently carrying out the full interior painting package across the apartments.

The project is under construction, with painting works progressing in coordination with the builder. Surfaces are being prepared and finished to specification, with attention to detailing and clean site practice.`,
  },
  {
    id: 'mariposa',
    title: 'Mariposa',
    location: 'Bondi Beach',
    type: 'Heritage Restoration',
    status: 'Completed',
    images: [mariposa1, mariposa2, mariposa3, mariposa4, mariposa5, mariposa6, mariposa7, mariposa8, mariposa9],
    intro: `Two 1930s Art Deco facades at 246–248 Campbell Parade were fully retained, while the building behind them was demolished and rebuilt. The project delivered eleven boutique apartments behind the protected heritage frontage.

Aukay Prime carried out the complete interior painting package for the new apartments. Working within the newly constructed structure, we prepared surfaces and applied the specified systems, ensuring proper adhesion and clean detailing throughout.

The project was designed by Luigi Rosselli Architects, with interiors by Handelsmann + Khaw, and built by Trescon. We completed all interior painting works once the structure was ready for finishing.`,
  },
]

function App() {
  const [selectedProject, setSelectedProject] = useState(null)
  const [lightboxIndex, setLightboxIndex] = useState(0)

  const openProject = (project) => {
    setSelectedProject(project)
    setLightboxIndex(0)
  }

  const closeProject = () => {
    setSelectedProject(null)
  }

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
              <div className="client-logo trescon">TC</div>
              <div>
                <h3>Trescon</h3>
                <p>Mariposa · Bondi Beach · Completed</p>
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
            <p>Project walkthrough · Bondi Beach</p>
          </div>
          <p className="video-note">Video coming soon.</p>
        </div>
      </section>

      <section id="work" className="work">
        <div className="work-header">
          <p className="section-label">Selected Work</p>
          <h2>Recent projects</h2>
        </div>
        <div className="work-grid">
          {projects.map(project => (
            <div 
              key={project.id} 
              className="work-card"
              onClick={() => openProject(project)}
            >
              <img src={project.images[0]} alt={project.title} />
              <div className="work-info">
                <span>{project.type} · {project.status}</span>
                <h3>{project.title}</h3>
                <p>{project.location}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {selectedProject && (
        <div className="project-modal" onClick={closeProject}>
          <div className="project-modal-content" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={closeProject}>×</button>
            
            <div className="modal-gallery">
              <img 
                src={selectedProject.images[lightboxIndex]} 
                alt={`${selectedProject.title} ${lightboxIndex + 1}`} 
              />
              {selectedProject.images.length > 1 && (
                <>
                  <button 
                    className="gallery-nav prev"
                    onClick={() => setLightboxIndex(i => (i - 1 + selectedProject.images.length) % selectedProject.images.length)}
                  >‹</button>
                  <button 
                    className="gallery-nav next"
                    onClick={() => setLightboxIndex(i => (i + 1) % selectedProject.images.length)}
                  >›</button>
                </>
              )}
              <div className="gallery-dots">
                {selectedProject.images.map((_, i) => (
                  <span 
                    key={i} 
                    className={i === lightboxIndex ? 'active' : ''}
                    onClick={() => setLightboxIndex(i)}
                  />
                ))}
              </div>
            </div>

            <div className="modal-info">
              <span className="section-label">{selectedProject.type} · {selectedProject.status}</span>
              <h2>{selectedProject.title}</h2>
              <p className="modal-location">{selectedProject.location}</p>
              <div className="modal-intro">
                {selectedProject.intro.split('\n\n').map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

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