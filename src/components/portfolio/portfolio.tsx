import { lazy, Suspense, useEffect, useRef, useState, type FormEvent } from 'react';
import { ArrowUpRight, ArrowDown, ArrowRight, Menu, X, Download, Github, Linkedin, Plus, Minus, Mail, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { portfolioConfig as config, createContactMailto } from '@/lib/portfolio-config';
const MechanicalScene = lazy(() => import('./mechanical-scene'));
const navigation = ['Home', 'About', 'Experience', 'Projects', 'Skills', 'Contact'];
const capabilities = [
  { title: 'Web development', label: 'PRACTICAL EXPERIENCE', skills: ['HTML5', 'CSS3', 'JavaScript', 'Front-end development', 'Responsive web design', 'Website deployment', 'Sanity CMS'] },
  { title: 'Digital design', label: 'PRACTICAL EXPERIENCE', skills: ['UI / UX design', 'Visual composition', 'Responsive interfaces', 'Digital branding'] },
  { title: 'Strategy & business', label: 'PRACTICAL EXPERIENCE', skills: ['SEO', 'Website strategy', 'Client communication', 'Project management', 'Business development', 'Digital marketing', 'Google Analytics'] },
  { title: 'Development tools', label: 'TOOLS & FOUNDATIONS', skills: ['GitHub', 'VS Code', 'JavaScript', 'Python · foundational familiarity'] },
  { title: 'AI & emerging technology', label: 'EXPLORING & DEVELOPING', skills: ['AI-assisted development', 'Generative AI', 'AI exploration', 'Automation concepts', 'Technology research'] },
  { title: 'Engineering', label: 'INTERESTS & FUTURE STUDY', skills: ['Mechanical engineering', 'Mechatronics', 'Robotics', 'Automotive technology', 'Mechanical systems', 'Electronics & embedded systems'] },
];
const experiences = [
  { date: 'APR 2026 — PRESENT', company: 'Veridian Digital', role: 'Founder & Digital Consultant', text: 'Founded an independent digital consulting practice. I work directly with businesses to understand their goals, develop custom websites, and improve their online presence through SEO and digital strategy.', details: ['Custom HTML, CSS, and JavaScript development', 'Responsive design, accessibility, and user experience', 'Client communication and end-to-end project ownership'], url: config.links.business },
  { date: 'APR 2026 — JUL 2026', company: 'Black Diamond Motors', role: 'Web Development Project', text: 'Designed and developed a luxury automotive rental website from concept to deployment, in collaboration with the client through Veridian Digital.', details: ['Front-end development and responsive implementation', 'Performance optimization and SEO', 'Translating business requirements into a digital experience'], url: 'https://www.blackdiamondmotors.ca/' },
  { date: 'SEP 2023 — SEP 2024', company: 'FRC 6070 · Gryphon Machine', role: 'Build Team Member', text: 'A hands-on introduction to engineering through FIRST Robotics Competition. I assisted with robot component design, fabrication, and assembly, working with teammates to troubleshoot mechanical issues and improve robot performance.', details: ['Mechanical design, fabrication, and assembly', 'Collaborative troubleshooting and technical problem-solving', 'Team Sustainability Award · Ontario District University of Waterloo event'], url: '' },
];

function SectionLabel({ number, children }: { number: string; children: React.ReactNode }) {
  return <div className="section-label"><span>{number}</span><span className="label-line" />{children}</div>;
}
function External({ href, children, className = '' }: { href: string; children: React.ReactNode; className?: string }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>;
}
export default function Portfolio() {
  const [hydrated, setHydrated] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState('home');
  const [intro, setIntro] = useState(false);
  const [openExperience, setOpenExperience] = useState<number | null>(0);
  const [projectDetail, setProjectDetail] = useState<string | null>(null);
  const [formStatus, setFormStatus] = useState('');
  const [sending, setSending] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  useEffect(() => {
    setHydrated(true);
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (config.introEnabled && !reduce) {
      try {
        if (!sessionStorage.getItem('ranish-intro-seen')) { setIntro(true); sessionStorage.setItem('ranish-intro-seen', 'true'); }
      } catch { /* Storage is optional. */ }
    }
    const timeout = setTimeout(() => setIntro(false), 1800);
    const reveal = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('revealed'); reveal.unobserve(entry.target); } }), { threshold: 0.08 });
    document.querySelectorAll('.reveal').forEach(el => reveal.observe(el));
    const sections = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); }), { rootMargin: '-15% 0px -65% 0px' });
    navigation.forEach(name => { const section = document.getElementById(name.toLowerCase()); if (section) sections.observe(section); });
    return () => { clearTimeout(timeout); reveal.disconnect(); sections.disconnect(); };
  }, []);
  useEffect(() => {
    document.body.classList.toggle('menu-is-open', menuOpen);
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => { document.body.classList.remove('menu-is-open'); window.removeEventListener('keydown', onKey); };
  }, [menuOpen]);
  async function submitContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (data.get('website')) return;
    const values = { name: String(data.get('name') ?? '').trim(), email: String(data.get('email') ?? '').trim(), subject: String(data.get('subject') ?? '').trim(), message: String(data.get('message') ?? '').trim() };
    if (Object.values(values).some(value => !value)) { setFormStatus('Please complete every field.'); return; }
    if (!config.contactEndpoint) {
      window.location.href = createContactMailto(values);
      setFormStatus('Your email draft is ready in your email app. Send it there to get in touch.');
      return;
    }
    setSending(true); setFormStatus('');
    try {
      const response = await fetch(config.contactEndpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      if (!response.ok) throw new Error('Submission failed');
      setFormStatus('Thank you — your message has been sent.'); form.reset();
    } catch { setFormStatus('Your message could not be sent. Please use the direct email link.'); }
    finally { setSending(false); }
  }
  const selectedProject = config.projects.find(project => project.id === projectDetail);
  return <div className={`portfolio${config.motionEnabled ? '' : ' motion-off'}`}>
    <a href="#main" className="skip-link">Skip to content</a>
    {intro && <div className="intro-screen"><span className="intro-mark">RU<span>®</span></span><div className="intro-name">RANISH UMASUTHAN</div><span className="mono">DESIGN. DEVELOP. ENGINEER.</span><Button variant="ghost" className="intro-skip" onClick={() => setIntro(false)}>Skip intro <ArrowRight /></Button></div>}
    <header className="site-header">
      <a href="#home" className="wordmark" aria-label="Ranish Umasuthan home" onClick={() => setMenuOpen(false)}>RU<span>®</span></a>
      <nav className="desktop-nav" aria-label="Main navigation">{navigation.map(name => <a key={name} href={`#${name.toLowerCase()}`} className={active === name.toLowerCase() ? 'active' : ''}>{name}</a>)}</nav>
      <a className="header-contact" href="#contact">Let’s talk <ArrowUpRight size={15} /></a>
      <Button variant="ghost" size="icon" className="mobile-menu-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</Button>
    </header>
    {menuOpen && <nav className="mobile-navigation" id="mobile-navigation" aria-label="Mobile navigation">{navigation.map((name, i) => <a key={name} href={`#${name.toLowerCase()}`} onClick={() => setMenuOpen(false)}><span className="mono">0{i + 1}</span>{name}<ArrowUpRight /></a>)}<span className="mobile-nav-footer mono">MISSISSAUGA, ONTARIO · CANADA</span></nav>}
    <main id="main">
      <section className="hero" id="home">
        {hydrated && <Suspense fallback={<div className="mechanical-scene" />}><MechanicalScene motionEnabled={config.motionEnabled} /></Suspense>}
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-content">
          <div className="hero-eyebrow mono"><span className="status-dot" />INDEPENDENT MIND. MULTIDISCIPLINARY APPROACH.</div>
          <h1><span>Ranish</span><span>Umasuthan<span className="name-period">.</span></span></h1>
          <div className="hero-description"><p>Designed with intention.<br /><em>Built with curiosity.</em></p><span className="hero-role mono">DESIGNER & DEVELOPER<br />ASPIRING ENGINEER · ENTREPRENEUR</span></div>
          <div className="hero-actions"><Button variant="default" size="lg" asChild><a href="#projects">Explore my work <ArrowUpRight /></a></Button><Button variant="ghost" size="lg" asChild><a href="#about">More about me <ArrowRight /></a></Button></div>
        </div>
        <div className="object-note mono"><span className="object-cross">+</span>FORM STUDY — 001<br /><span>CONTINUOUS GEOMETRY / CHROME</span></div>
        <div className="hero-bottom"><span className="mono"><MapPin size={12} /> MISSISSAUGA, ONTARIO</span><a href="#about" className="scroll-cue mono">SCROLL TO EXPLORE <ArrowDown size={15} /></a><span className="mono hero-index">PORTFOLIO / 2026</span></div>
      </section>
      <div className="discipline-band"><span>Digital design</span><Plus /><span>Web development</span><Plus /><span>Entrepreneurship</span><Plus /><span>Engineering curiosity</span><Plus /></div>
      <section id="about" className="section about-section">
        <SectionLabel number="01">THE PERSON BEHIND THE WORK</SectionLabel>
        <div className="about-layout reveal"><h2>A little about<br />what <em>drives me.</em></h2><div className="about-copy"><p className="lead">I like understanding how things work.<br />Then figuring out how to make them better.</p><p>I’m Ranish — a student, entrepreneur, and self-taught developer based in Mississauga, Ontario. I build at the intersection of technology, engineering, design, and entrepreneurship.</p><p>I started developing websites independently, learning through practical projects and my own business, Veridian Digital. What interests me most is taking an idea, understanding it, and turning it into something real.</p><p>My long-term ambition is to pursue mechanical or mechatronics engineering, exploring the relationship between mechanical systems, electronics, automation, and software.</p><Button variant="outline" size="lg" asChild><a href={config.resumeUrl} download="Ranish_Umasuthan_Resume.pdf" target="_blank" rel="noopener noreferrer">Download résumé <Download /></a></Button></div></div>
        <div className="qualities reveal">{['Self-directed learning', 'Technical curiosity', 'Problem-solving', 'Project ownership', 'Entrepreneurial thinking', 'Creative development', 'Adaptability', 'Long-term commitment'].map((quality, i) => <span key={quality}><span className="mono">0{i + 1}</span>{quality}</span>)}</div>
      </section>
      <section id="experience" className="section experience-section">
        <SectionLabel number="02">EXPERIENCE & BACKGROUND</SectionLabel>
        <div className="section-heading reveal"><h2>Learning by<br /><em>doing.</em></h2><p>Independent projects. Real collaboration.<br />A foundation built through experience.</p></div>
        <div className="experience-list">{experiences.map((experience, index) => <article className="experience-row reveal" key={experience.company}><span className="experience-date mono">{experience.date}</span><div className="experience-main"><Button variant="ghost" className="experience-toggle" onClick={() => setOpenExperience(openExperience === index ? null : index)} aria-expanded={openExperience === index} aria-controls={`experience-${index}`}><span><span className="experience-company">{experience.company}</span><span className="experience-role">{experience.role}</span></span>{openExperience === index ? <Minus /> : <Plus />}</Button>{openExperience === index && <div className="experience-details" id={`experience-${index}`}><p>{experience.text}</p><ul>{experience.details.map(detail => <li key={detail}>{detail}</li>)}</ul>{experience.url && <External href={experience.url} className="text-link">Visit website <ArrowUpRight size={15} /></External>}</div>}</div></article>)}</div>
        <div className="background-grid reveal"><div><h3>Education</h3><span className="mono">SEP 2023 — JUN 2027</span><p>Glenforest Secondary School</p><span>Ontario Secondary School Diploma · in progress</span><span>Mississauga, Ontario</span></div><div><h3>Community</h3>{[['GlobalMedic', 'JUL 2026'], ['Rotary Club of Mississauga', 'JUL 2025'], ['Mississauga Tamil Association', 'JAN 2025'], ['Glenforest Eco Club', 'SEP 2024 — JAN 2025']].map(([name, date]) => <div className="community-row" key={name}><span>{name}<small>Student volunteer</small></span><span className="mono">{date}</span></div>)}</div><div><h3>Certifications</h3><p>Worker Health and Safety Awareness</p><span className="mono">JUN 2026</span><p>What Is Generative AI? · LinkedIn</p><span className="mono">DEC 2025</span></div></div>
      </section>
      <section id="projects" className="section projects-section">
        <SectionLabel number="03">SELECTED WORK</SectionLabel>
        <div className="section-heading reveal"><h2>Ideas made<br /><em>tangible.</em></h2><p>Two deployed websites.<br />Built with care, from concept to launch.</p></div>
        {config.projects.map(project => <article className="project reveal" key={project.id}><div className="project-preview"><External href={project.url} className="desktop-preview"><div className="browser-chrome"><span><i /><i /><i /></span><span className="mono">{project.url.replace('https://', '').replace(/\/$/, '')}</span><ArrowUpRight size={12} /></div><img src={project.desktop} alt={`${project.title} live website — desktop homepage`} loading="lazy" width="1440" height="960" /></External><External href={project.url} className="mobile-preview"><div className="phone-speaker" /><img src={project.mobile} alt={`${project.title} live website — mobile homepage`} loading="lazy" width="390" height="844" /></External><span className="preview-caption mono">DESIGNED & DEVELOPED BY RANISH UMASUTHAN</span></div><div className="project-info"><div><span className="mono project-category">{project.id} / {project.category}</span><h3>{project.title}</h3></div><div className="project-description"><p>{project.description}</p><div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div><div className="project-links"><External href={project.url} className="text-link">Visit live website <ArrowUpRight size={17} /></External><Button variant="ghost" onClick={() => setProjectDetail(project.id)}>Project details <Plus /></Button></div></div></div></article>)}
      </section>
      <section id="skills" className="section skills-section"><SectionLabel number="04">TECHNICAL SKILLS & CAPABILITIES</SectionLabel><div className="section-heading reveal"><h2>Curiosity drives<br /><em>what I build.</em></h2><p>A practical toolkit, with plenty<br />of room to keep growing.</p></div><div className="capabilities">{capabilities.map((category, i) => <article className="capability reveal" key={category.title}><div className="capability-top mono"><span>0{i + 1}</span><ArrowUpRight size={16} /></div><h3>{category.title}</h3><span className="mono capability-label">{category.label}</span><div className="skill-list">{category.skills.map(skill => <span key={skill}>{skill}</span>)}</div></article>)}</div></section>
      <section className="section business-section"><SectionLabel number="05">THE ENTREPRENEURIAL CHAPTER</SectionLabel><div className="business-layout reveal"><div><span className="mono">FOUNDED APRIL 2026</span><h2>An idea turned<br /><em>into a business.</em></h2><External href={config.links.business} className="text-link">Explore Veridian Digital <ArrowUpRight /></External></div><div className="business-copy"><h3>Veridian Digital<span>↗</span></h3><p>An independent digital consulting practice helping businesses establish and improve their online presence through custom website development, digital strategy, and SEO.</p><p>As its founder, I manage the journey from understanding a client’s requirements to developing and deploying a practical solution. It’s taught me as much about ownership, communication, and project management as it has about development.</p><div className="business-meta mono"><span>INDEPENDENTLY FOUNDED</span><span>CLIENT-FOCUSED DEVELOPMENT</span></div></div></div></section>
      <section className="section interests-section"><SectionLabel number="06">BEYOND THE SCREEN</SectionLabel><div className="section-heading reveal"><h2>Always a<br /><em>student of something.</em></h2></div><div className="interest-grid reveal"><article><span className="mono">01 / ENGINEERING</span><h3>The digital.<br />The mechanical.<br /><em>The connection.</em></h3><p>I’m interested in how software and physical technology come together — from robotics and automation to mechanical and electromechanical systems. Mechanical or mechatronics engineering is the direction I want to pursue.</p></article><article><span className="mono">02 / AUTOMOTIVE</span><h3>More than<br /><em>what moves us.</em></h3><p>Vehicle engineering, design, performance, and modifications. I’m drawn to the thought and precision behind how a vehicle looks, works, and feels.</p></article><article><span className="mono">03 / TECHNOLOGY</span><h3>Learning.<br />Experimenting.<br /><em>Repeat.</em></h3><p>Exploring new software, emerging tools, and practical applications of technology. Independent learning is a constant part of how I develop ideas and solve problems.</p></article></div></section>
      {config.carnaticSectionEnabled && <section className="section carnatic-section"><SectionLabel number="07">CARNATIC PERCUSSION</SectionLabel><div className="about-layout"><h2>More than 10 years<br /><em>of musical training.</em></h2><div className="about-copy"><p>I began learning the mridangam in October 2014, at approximately five years old, later expanding to the ghatam and morsing.</p><p>I studied under Shri Vasuthevan Rajalingam and Shri Ramanan Krishnarasa, completing graded examinations through Thamil Isai Kalaamanram of Ontario. Temple performances, cultural programs, and concert setup have been part of that journey.</p><p>A practice in patience, discipline, and long-term commitment — balancing consistent learning with everything else I do.</p></div></div></section>}
      <section id="contact" className="section contact-section"><SectionLabel number={config.carnaticSectionEnabled ? '08' : '07'}>LET’S CONNECT</SectionLabel><div className="contact-layout reveal"><div><h2>Have something<br /><em>in mind?</em></h2><p>I’m always interested in connecting with people, exploring new opportunities, and working on ideas that bring technology, engineering, and creativity together.</p><a href={`mailto:${config.email}`} className="contact-email">{config.email}<ArrowUpRight size={20} /></a><div className="contact-socials"><External href={config.links.linkedin}>LinkedIn <ArrowUpRight size={14} /></External><External href={config.links.github}>Personal GitHub <ArrowUpRight size={14} /></External><External href={config.links.businessGithub}>Veridian GitHub <ArrowUpRight size={14} /></External></div></div><form onSubmit={submitContact} ref={formRef} className="contact-form"><div className="form-pair"><label>Your name<input required name="name" autoComplete="name" placeholder="Alex Morgan" maxLength={120} /></label><label>Email address<input required name="email" type="email" autoComplete="email" placeholder="alex@example.com" maxLength={254} /></label></div><label>Subject<input required name="subject" placeholder="An opportunity, an idea, a conversation…" maxLength={180} /></label><label>Your message<textarea required name="message" placeholder="Tell me what you’re thinking." rows={4} maxLength={5000} /></label><div className="honeypot" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div><div className="form-bottom"><span>{config.contactEndpoint ? 'A conversation starts here.' : 'Opens a draft in your email app.'}</span><Button variant="default" size="lg" type="submit" disabled={sending}>{sending ? 'Sending…' : config.contactEndpoint ? 'Send message' : 'Compose email'}<ArrowUpRight /></Button></div><p className="form-status" role="status">{formStatus}</p></form></div></section>
    </main>
    <footer className="site-footer"><a href="#home" className="footer-name">Ranish Umasuthan<span>®</span></a><span className="mono">© {new Date().getFullYear()} · BUILT WITH INTENTION.</span><div><External href={config.links.linkedin}><Linkedin size={17} /><span className="sr-only">LinkedIn</span></External><External href={config.links.github}><Github size={17} /><span className="sr-only">Personal GitHub</span></External><External href={config.links.businessGithub}><Github size={17} /><span className="sr-only">Veridian Digital GitHub</span></External><a href={`mailto:${config.email}`} aria-label="Email Ranish"><Mail size={17} /></a><a href="#home" aria-label="Back to top"><ArrowUpRight size={20} /></a></div></footer>
    {selectedProject && <ProjectDialog project={selectedProject} close={() => setProjectDetail(null)} />}
  </div>;
}
function ProjectDialog({ project, close }: { project: typeof config.projects[number]; close: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => { const element = dialog.current; element?.showModal(); return () => element?.close(); }, []);
  return <dialog ref={dialog} className="project-dialog" onCancel={close} onClick={event => { if (event.target === event.currentTarget) close(); }} aria-labelledby="project-dialog-title"><div className="dialog-content"><Button variant="ghost" size="icon" className="dialog-close" aria-label="Close project details" onClick={close}><X /></Button><span className="mono">{project.id} / SELECTED WORK · {project.year}</span><h2 id="project-dialog-title">{project.title}</h2><p>{project.description}</p><h3>My contribution</h3><ul>{project.contributions.map(contribution => <li key={contribution}>{contribution}</li>)}</ul><div className="project-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div><div className="project-links"><External href={project.url} className="text-link">Visit live website <ArrowUpRight size={16} /></External><External href={config.links.businessGithub} className="text-link">Veridian GitHub <Github size={16} /></External></div></div></dialog>;
}
