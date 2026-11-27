import { useEffect, useState, type FormEvent } from 'react'
import { motion } from 'motion/react'
import { ArrowDown, ArrowUpRight, Award, BriefcaseBusiness, Check, Code2, Download, GraduationCap, Layers3, Linkedin, Mail, MapPin, Menu, Moon, Phone, Send, Sparkles, Sun, X } from 'lucide-react'
import { z } from 'zod'
import { certifications, education, experiences, highlights, profile, projects, skills } from './data/portfolio'
import { toggleTheme } from './features/theme/themeSlice'
import { useAppDispatch, useAppSelector } from './store/hooks'

const navItems = [
  ['About', '#about'], ['Experience', '#experience'], ['Projects', '#projects'],
  ['Skills', '#skills'], ['Education', '#education'], ['Contact', '#contact'],
]
const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.'),
  email: z.string().trim().email('Please enter a valid email address.'),
  message: z.string().trim().min(10, 'Please add a little more detail (at least 10 characters).'),
})

function App() {
  const dispatch = useAppDispatch()
  const theme = useAppSelector((state) => state.theme.mode)
  const [menuOpen, setMenuOpen] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [formError, setFormError] = useState('')

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#090b14' : '#f7f7fb')
  }, [theme])

  const handleContact = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const result = contactSchema.safeParse(form)
    if (!result.success) {
      setFormError(result.error.issues[0]?.message ?? 'Please check the form.')
      return
    }
    setFormError('')
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name}\nEmail: ${form.email}`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Priyanka Tawale home"><span className="brand-mark">P</span><span>priyanka<span className="brand-dot">.</span></span></a>
        <nav className={`desktop-nav ${menuOpen ? 'nav-open' : ''}`} aria-label="Main navigation">
          {navItems.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
        </nav>
        <div className="header-actions">
          <button className="icon-button" onClick={() => dispatch(toggleTheme())} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>{theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}</button>
          <a className="header-cta" href="#contact">Let's talk <ArrowUpRight size={15} /></a>
          <button className="icon-button menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <motion.div className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .5 }}><span className="status-pulse" /> {profile.availability}</motion.div>
            {/* <motion.h3 className="hero-kicker" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .1 }}>HELLO, I'M PRIYANKA TAWALE</motion.h3> */}
            <h3 className="hero-kicker">HELLO, I'M PRIYANKA TAWALE</h3>
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .15, duration: .65 }}>Frontend Developer<br />crafting <span className="gradient-text">digital experiences.</span></motion.h1>
            <motion.p className="hero-description" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .25 }}>{profile.summary}</motion.p>
            <motion.div className="hero-actions" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .35 }}>
              <a className="button button-primary" href="#projects">Explore my work <ArrowUpRight size={17} /></a>
              <a className="button button-ghost" href={profile.resume} download>Download resume <Download size={16} /></a>
            </motion.div>
            <div className="hero-socials"><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn <ArrowUpRight size={13} /></a><a href={`mailto:${profile.email}`}><Mail size={17} /> Email <ArrowUpRight size={13} /></a><span><MapPin size={16} /> {profile.location}</span></div>
          </div>
          <motion.div className="hero-visual" initial={{ opacity: 0, scale: .94, x: 20 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ duration: .7, delay: .2 }}>
            <div className="portrait-frame"><div className="portrait-glow" /><img src={profile.photo} alt="Portrait of Priyanka Tawale" /><div className="portrait-caption"><span className="caption-dot" /> FRONTEND DEVELOPER</div></div>
            <div className="floating-chip chip-top"><Code2 size={22} /><span style={{ fontSize: "15px" }}>React + TypeScript</span></div>
            <div className="floating-chip chip-bottom"  style={{ margin: "0px 0px 40px 20px" }}><Layers3 size={16} /><span>Microfrontend architecture</span></div>
            <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          </motion.div>
          <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={15} /></a>
        </section>

        <section className="stats-strip section-wrap" aria-label="Career highlights">
          {highlights.map((item) => <div className="stat" key={item.label}><strong>{item.value}</strong><span style={{ fontSize:"14px",}}>{item.label}</span></div>)}
        </section>

        <section className="section section-wrap" id="about">
          <SectionHeading number="01" eyebrow="A LITTLE ABOUT ME" title="Engineering with clarity." />
          <div className="about-grid">
            <div className="about-lead"><p className="large-copy">I enjoy turning complex product requirements into <span className="text-accent">simple, intuitive interfaces</span> that feel effortless to use.</p><p className="muted-copy">My work sits at the intersection of frontend architecture, thoughtful UI engineering and collaboration. I care about maintainable code, accessible experiences and measurable product quality.</p><a className="text-link" href={profile.linkedin} target="_blank" rel="noreferrer">More about my journey <ArrowUpRight size={16} /></a></div>
            <div className="about-cards"><div className="mini-card"><Sparkles size={20} /><h3>Thoughtful engineering</h3><p>Reusable systems, clean component boundaries and pragmatic architecture.</p></div><div className="mini-card"><BriefcaseBusiness size={20} /><h3>Product mindset</h3><p>Collaborating with design, product and backend teams to solve real user needs.</p></div><div className="mini-card"><Check size={20} /><h3>Quality by default</h3><p>Testing, accessibility and performance are part of the build—not an afterthought.</p></div><div className="mini-card"><Layers3 size={20} /><h3>Shared foundations</h3><p>Design systems, component libraries and microfrontend experiences.</p></div></div>
          </div>
        </section>

        <section className="section section-wrap" id="experience">
          <SectionHeading number="02" eyebrow="WHERE I'VE WORKED" title="Experience & impact." />
          <div className="timeline">{experiences.map((job, index) => <motion.article className="timeline-item" key={job.company} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .45, delay: index * .04 }}><div className="timeline-marker">0{index + 1}</div><div className="experience-card"><div className="experience-top"><div><p className="period">{job.period}</p><h3>{job.role}</h3><p className="company-name">{job.company}</p></div><span className="work-type">{job.location}</span></div><p className="job-description">{job.description}</p><ul className="achievement-list">{job.highlights.map((point) => <li key={point}>{point}</li>)}</ul><div className="tag-row">{job.stack.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div></div></motion.article>)}</div>
        </section>

        <section className="section section-wrap" id="projects">
          <SectionHeading number="03" eyebrow="SELECTED WORK" title="Projects, not just pixels." description="A selection of product areas and engineering contributions. Confidential work is represented as high-level case studies." />
          <div className="project-grid">{projects.map((project, index) => <motion.article className={`project-card project-${project.accent}`} key={project.number} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .5, delay: index * .07 }}><div className="project-art"><span className="project-number">/{project.number}</span><div className="art-orbit art-orbit-a" /><div className="art-orbit art-orbit-b" /><div className="art-glyph">{index === 0 ? <Layers3 size={48} /> : index === 1 ? <BriefcaseBusiness size={48} /> : index === 2 ? <Code2 size={48} /> : <GraduationCap size={48} />}</div><span className="art-label">CASE STUDY</span></div><div className="project-content"><p className="project-type">{project.type}</p><h3>{project.name}</h3><p>{project.description}</p><div className="project-contribution"><strong>My contribution</strong><span>{project.contribution}</span></div><div className="project-outcome"><Check size={15} /> {project.outcome}</div><div className="tag-row">{project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div></div></motion.article>)}</div>
        </section>

        <section className="section section-wrap" id="skills">
          <SectionHeading number="04" eyebrow="MY TOOLKIT" title="Tools I use to build." description="A practical toolkit shaped by product work, collaboration and continuous learning." />
          <div className="skills-grid">{skills.map((group, index) => <div className="skill-card" key={group.category}><div className="skill-card-head"><span>0{index + 1}</span><h3>{group.category}</h3></div><div className="skill-pills">{group.items.map((skill) => <span key={skill}>{skill}</span>)}</div></div>)}</div>
        </section>

        <section className="section section-wrap" id="education">
          <SectionHeading number="05" eyebrow="ACADEMIC BACKGROUND" title="Learning is ongoing." description="Academic qualifications are listed as text only. Degree certificate scans and document images are intentionally not displayed." />
          <div className="education-list">{education.map((item, index) => <article className="education-item" key={index}><div className="education-icon"><GraduationCap size={21} /></div><div className="education-main"><p className="period">{item.period}</p><h3>{item.degree}</h3><p>{item.institute}</p></div><span className="education-result">{item.result}</span></article>)}</div>
        </section>

        <section className="section section-wrap" id="certifications">
          <SectionHeading number="06" eyebrow="CONTINUOUS LEARNING" title="Certifications & courses." description="Placeholder cards are ready for your certificates. Add titles and verification links when you decide which credentials to publish." />
          <div className="cert-grid">{certifications.map((cert, index) => <article className="cert-card" key={`${cert.title}-${index}`}><div className="cert-icon"><Award size={22} /></div><span className="placeholder-label">{cert.status}</span><h3>{cert.title}</h3><p className="cert-issuer">{cert.issuer} · {cert.date}</p><p>{cert.description}</p>
          </article>)}</div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <div className="contact-panel"><div className="contact-copy"><p className="section-eyebrow"><span>07</span> HAVE A PROJECT OR ROLE IN MIND?</p><h2>Let's build something <span className="gradient-text">meaningful.</span></h2><p className="muted-copy">If you're looking for a frontend developer who cares about craft, collaboration and product outcomes, I'd love to hear from you.</p><div className="contact-links"><a href={`mailto:${profile.email}`}><Mail size={17} />{profile.email}<ArrowUpRight size={14} /></a><a href={`tel:${profile.phone.replaceAll(' ', '')}`}><Phone size={17} />{profile.phone}<ArrowUpRight size={14} /></a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} />LinkedIn profile<ArrowUpRight size={14} /></a></div></div><form className="contact-form" onSubmit={handleContact}><label>Your name<input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="How should I address you?" /></label><label>Email address<input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@company.com" /></label><label>Message<textarea rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell me a little about the opportunity..." /></label>{formError && <p className="form-error" role="alert">{formError}</p>}<button className="button button-primary form-submit" type="submit">Send an email <Send size={16} /></button><p className="form-note">This opens your email application with a pre-filled message. No message is sent by this website.</p></form></div>
        </section>
      </main>

      <footer className="site-footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">P</span><span>priyanka<span className="brand-dot">.</span></span></a><p>Designed & built with care. © {new Date().getFullYear()} Priyanka Tawale.</p><a className="back-top" href="#home">Back to top <ArrowUpRight size={14} /></a></footer>
    </div>
  )
}

function SectionHeading({ number, eyebrow, title, description }: { number: string; eyebrow: string; title: string; description?: string }) {
  return <div className="section-heading"><p className="section-eyebrow"><span>{number}</span>{eyebrow}</p><div className="heading-row"><h2>{title}</h2>{description && <p className="heading-description">{description}</p>}</div></div>
}

export default App
