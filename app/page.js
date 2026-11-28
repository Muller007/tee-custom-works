'use client';

import { useMemo, useState } from 'react';

const projects = [
  { title: 'Contemporary Kitchen', category: 'Kitchens', image: '/kitchen-1.jpg', detail: 'A considered kitchen, tailored to the way you live.' },
  { title: 'Island Kitchen', category: 'Kitchens', image: '/island-1.jpg', detail: 'A statement island with space to gather.' },
  { title: 'Bespoke Wardrobe', category: 'Wardrobes', image: '/bedroom-1.jpg', detail: 'Beautifully organised storage, made to measure.' },
  { title: 'Modern Kitchen', category: 'Kitchens', image: '/kitchen-3.jpg', detail: 'Clean lines and practical everyday details.' },
  { title: 'Bedroom Storage', category: 'Wardrobes', image: '/bedroom-3.jpg', detail: 'A calm, cohesive finish for your bedroom.' },
  { title: 'Custom Vanity', category: 'Other', image: '/vanity-1.jpg', detail: 'A refined finishing touch for your space.' },
];

const services = [
  { number: '01', title: 'Custom kitchens', text: 'Thoughtfully planned kitchens designed around your space, style and everyday routines.' },
  { number: '02', title: 'Fitted wardrobes', text: 'Made-to-fit bedroom storage that brings order, character and a clean finish.' },
  { number: '03', title: 'TV units & built-ins', text: 'Purposeful statement pieces and built-in cabinetry that make every detail count.' },
  { number: '04', title: 'Vanities & interiors', text: 'Custom cabinetry and finishing details that bring a room together.' },
];

const steps = [
  ['01', 'Tell us what you have in mind', 'Share your ideas, inspiration, measurements or a photo of your space.'],
  ['02', 'Plan your design', 'We discuss the details and shape a solution around your needs.'],
  ['03', 'Make it yours', 'Your custom work is brought together with care and attention to detail.'],
];

function ArrowUpRight() {
  return <span aria-hidden="true" className="arrow-icon">↗</span>;
}

export default function Home() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [menuOpen, setMenuOpen] = useState(false);
  const [clip, setClip] = useState(52);
  const [form, setForm] = useState({ name: '', phone: '', project: 'Kitchen', message: '' });

  const visibleProjects = useMemo(
    () => activeFilter === 'All' ? projects : projects.filter((project) => project.category === activeFilter),
    [activeFilter]
  );

  function submitEnquiry(event) {
    event.preventDefault();
    const message = [
      'Hello Tee Custom Kitchens, I would like to enquire about a project.',
      '',
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Project: ${form.project}`,
      `Details: ${form.message || 'I would like to discuss my ideas.'}`,
    ].join('\n');
    window.open(`https://wa.me/27719577249?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
  }

  return (
    <main>
      <div className="announcement">
        <span>Made for your space. Designed around your life.</span>
        <a href="https://wa.me/27719577249" target="_blank" rel="noreferrer">Start a conversation <ArrowUpRight /></a>
      </div>

      <header className="site-header">
        <a className="brand" href="#home" aria-label="Tee Custom Kitchens home">
          <img src="/tee-custom-kitchens-mark.svg" alt="" />
          <span className="brand-copy"><strong>TEE</strong><small>CUSTOM KITCHENS</small></span>
        </a>
        <button className="menu-toggle" type="button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <span></span><span></span>
        </button>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          {['Services', 'Our work', 'Our process', 'About'].map((item) => (
            <a key={item} href={`#${item.toLowerCase().replaceAll(' ', '-')}`} onClick={() => setMenuOpen(false)}>{item}</a>
          ))}
          <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>Request a quote <ArrowUpRight /></a>
        </nav>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="eyebrow"><span></span> BESPOKE INTERIORS & CABINETRY</p>
          <h1>Spaces that feel<br /><em>beautifully</em> yours.</h1>
          <p className="hero-description">Custom kitchens, fitted wardrobes and thoughtful built-in pieces — made to fit your home and the way you live.</p>
          <div className="hero-actions">
            <a className="button button-dark" href="#contact">Discuss your project <ArrowUpRight /></a>
            <a className="text-link" href="#our-work">Explore our work <span>↓</span></a>
          </div>
          <div className="hero-note"><span className="note-line"></span><span>DESIGNED WITH INTENTION. MADE WITH CARE.</span></div>
        </div>
        <div className="hero-visual">
          <img className="hero-main-image" src="/kitchen-1.jpg" alt="Custom kitchen interior by Tee Custom Kitchens" />
          <div className="hero-image-tag"><span>01 / 04</span><strong>Considered details.<br />Everyday living.</strong></div>
          <div className="hero-side-image"><img src="/bedroom-1.jpg" alt="Bespoke fitted bedroom cabinetry" /></div>
          <div className="vertical-caption">KITCHENS · WARDROBES · BUILT-INS</div>
        </div>
      </section>

      <section className="intro-strip">
        <p>GOOD DESIGN ISN’T JUST WHAT YOU SEE.<br /><span>IT’S HOW YOUR SPACE WORKS FOR YOU.</span></p>
        <a href="#about">Get to know Tee <ArrowUpRight /></a>
      </section>

      <section className="section services-section" id="services">
        <div className="section-heading">
          <div><p className="eyebrow">WHAT WE CREATE</p><h2>Made around <em>you.</em></h2></div>
          <p className="section-intro">From the first idea to the finishing touches, we create custom interior solutions that balance form, function and your personal style.</p>
        </div>
        <div className="services-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <span className="service-number">{service.number}</span>
              <div><h3>{service.title}</h3><p>{service.text}</p></div>
              <a href="#contact" aria-label={`Enquire about ${service.title}`}><ArrowUpRight /></a>
            </article>
          ))}
        </div>
      </section>

      <section className="section portfolio-section" id="our-work">
        <div className="section-heading portfolio-heading">
          <div><p className="eyebrow">SELECTED PROJECTS</p><h2>Details make<br /><em>the difference.</em></h2></div>
          <p className="section-intro">A selection of custom spaces and pieces. Every project starts with a conversation about what matters to you.</p>
        </div>
        <div className="filter-row" role="group" aria-label="Filter projects">
          {['All', 'Kitchens', 'Wardrobes', 'Other'].map((filter) => (
            <button key={filter} type="button" className={activeFilter === filter ? 'filter-button active' : 'filter-button'} onClick={() => setActiveFilter(filter)}>{filter}</button>
          ))}
          <span className="project-count">{String(visibleProjects.length).padStart(2, '0')} PROJECTS</span>
        </div>
        <div className="project-grid">
          {visibleProjects.map((project, index) => (
            <article className={index === 0 && activeFilter === 'All' ? 'project-card project-featured' : 'project-card'} key={project.title}>
              <a className="project-image" href="#contact" aria-label={`Enquire about ${project.title}`}>
                <img src={project.image} alt={project.title} loading="lazy" />
                <span className="project-arrow"><ArrowUpRight /></span>
              </a>
              <div className="project-meta"><span>{project.category}</span><span>0{index + 1}</span></div>
              <h3>{project.title}</h3><p>{project.detail}</p>
            </article>
          ))}
        </div>
        <div className="portfolio-bottom"><span>HAVE A SPACE IN MIND?</span><a href="#contact">Let’s make it yours <ArrowUpRight /></a></div>
      </section>

      <section className="comparison-section">
        <div className="comparison-copy">
          <p className="eyebrow">THE TRANSFORMATION</p>
          <h2>See the space<br /><em>differently.</em></h2>
          <p>Move the slider to compare the original space with the finished transformation. Great design begins with seeing what’s possible.</p>
          <a className="button button-light" href="#contact">Plan your transformation <ArrowUpRight /></a>
        </div>
        <div className="comparison-frame">
          <img src="/after.jpg" alt="Finished transformed interior" />
          <div className="comparison-before" style={{ clipPath: `inset(0 ${100 - clip}% 0 0)` }}>
            <img src="/before.jpg" alt="Original interior before renovation" />
          </div>
          <span className="compare-label compare-before-label">BEFORE</span>
          <span className="compare-label compare-after-label">AFTER</span>
          <input aria-label="Compare before and after images" className="compare-range" type="range" min="0" max="100" value={clip} onChange={(event) => setClip(Number(event.target.value))} />
          <span className="compare-divider" style={{ left: `${clip}%` }}><i>↔</i></span>
        </div>
      </section>

      <section className="section process-section" id="our-process">
        <div className="section-heading">
          <div><p className="eyebrow">A SIMPLE PROCESS</p><h2>From first thought<br />to <em>finished space.</em></h2></div>
          <p className="section-intro">A good result starts with listening. We keep the process clear, collaborative and centred on your needs.</p>
        </div>
        <div className="process-grid">
          {steps.map(([number, title, text]) => <article className="process-card" key={number}><span>{number}</span><h3>{title}</h3><p>{text}</p></article>)}
        </div>
      </section>

      <section className="about-section" id="about">
        <div className="about-image"><img src="/island-2.jpg" alt="Custom island kitchen detail" loading="lazy" /></div>
        <div className="about-copy">
          <p className="eyebrow">A PERSONAL APPROACH</p>
          <h2>Thoughtful work.<br /><em>Personal spaces.</em></h2>
          <p>At Tee Custom Kitchens, we believe your home should work beautifully for you. We bring your ideas into focus through custom cabinetry and interior solutions shaped around your space, preferences and everyday life.</p>
          <p>Whether you’re planning a new kitchen, refreshing your bedroom storage or adding a custom feature, let’s create something that feels right at home.</p>
          <a className="text-link" href="#contact">Let’s talk about your project <ArrowUpRight /></a>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-copy">
          <p className="eyebrow">YOUR NEXT PROJECT STARTS HERE</p>
          <h2>Let’s create<br /><em>something lasting.</em></h2>
          <p>Tell us a little about your project. We’ll continue the conversation with you on WhatsApp.</p>
          <div className="contact-details">
            <a href="tel:+27719577249"><span>CALL US</span>+27 71 957 7249</a>
            <a href="mailto:tee@teecustomworks.co.za"><span>EMAIL</span>tee@teecustomworks.co.za</a>
          </div>
        </div>
        <form className="enquiry-form" onSubmit={submitEnquiry}>
          <label>Your name<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="How should we address you?" /></label>
          <label>Phone number<input required type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+27 ..." /></label>
          <label>What are you planning?
            <select value={form.project} onChange={(e) => setForm({ ...form, project: e.target.value })}>
              <option>Kitchen</option><option>Wardrobe</option><option>TV unit / built-in</option><option>Vanity</option><option>Other</option>
            </select>
          </label>
          <label>Tell us about it<textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} rows="3" placeholder="Share your ideas, space or timeline..." /></label>
          <button className="button button-dark submit-button" type="submit">Send enquiry on WhatsApp <ArrowUpRight /></button>
          <small>By continuing, WhatsApp will open with your enquiry ready to send.</small>
        </form>
      </section>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#home"><img src="/tee-custom-kitchens-mark.svg" alt="" /><span className="brand-copy"><strong>TEE</strong><small>CUSTOM KITCHENS</small></span></a>
        <p>Custom kitchens and interiors, thoughtfully made.</p>
        <div className="footer-links"><a href="https://facebook.com/teecustomkitchens" target="_blank" rel="noreferrer">Facebook</a><a href="https://instagram.com/teecustomkitchens" target="_blank" rel="noreferrer">Instagram</a><a href="https://wa.me/27719577249" target="_blank" rel="noreferrer">WhatsApp</a></div>
        <span className="copyright">© {new Date().getFullYear()} Tee Custom Kitchens. All rights reserved.</span>
      </footer>

      <a className="floating-whatsapp" href="https://wa.me/27719577249" target="_blank" rel="noreferrer" aria-label="Chat with Tee Custom Kitchens on WhatsApp"><span>↗</span></a>
    </main>
  );
}
