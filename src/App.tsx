import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Moon,
  Phone,
  Sun,
  X,
} from 'lucide-react'

type Theme = 'dark' | 'light'

const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Work', href: '#work' },
  { label: 'Writing', href: '#writing' },
  { label: 'Contact', href: '#contact' },
]
const RESUME_URL = '/resume.pdf'

const projects = [
  {
    number: '01',
    name: 'SummarAI',
    type: 'Independent project',
    description:
      'An AI-powered text summarization application, developed end to end from backend and frontend through API integrations and deployment.',
    stack: ['Java 17', 'Spring Boot', 'React', 'OpenAI API', 'GNews API', 'Docker', 'AWS'],
    href: 'https://d2l163kqlg2jao.cloudfront.net/',
    linkLabel: 'Visit live project',
    visual: 'summarai',
  },
  {
    number: '02',
    name: 'CRM POC',
    type: 'Wipro training capstone / technical POC',
    description:
      'A Java full-stack CRM training capstone covering customer management, interaction tracking, authentication, and role-based access. Submitted and approved as a technical POC.',
    stack: ['Java', 'Spring Boot', 'Angular', 'MySQL', 'Spring Security', 'JWT', 'Spring Data JPA', 'REST APIs', 'Microservices', 'Eureka'],
    visual: 'crm',
  },
  {
    number: '03',
    name: 'Jira Sprint Analytics',
    type: 'Wipro internal team initiative',
    description:
      'A team initiative integrating Jira sprint data with Excel reporting. My contributions included the Jira integration, custom-field discovery and mapping, and report generation.',
    stack: ['Node.js', 'Jira REST APIs', 'Excel automation'],
    visual: 'jira',
  },
]

const skillGroups = [
  { name: 'Programming languages', items: 'Java · JavaScript · TypeScript · Python' },
  { name: 'Backend development', items: 'Spring Boot · Spring MVC · Node.js · Express · GraphQL · REST APIs · Microservices' },
  { name: 'Frontend development', items: 'React · Angular · HTML5 · CSS3' },
  { name: 'Databases', items: 'MySQL · Redis · PostgreSQL' },
  { name: 'Cloud & DevOps', items: 'AWS (EC2, S3, CloudFront, CloudWatch, IAM) · Docker · CI/CD' },
  { name: 'Testing', items: 'JUnit · Mockito · Postman' },
  { name: 'Tools & platforms', items: 'Jira · Git · Maven · Retool · Excel automation' },
  { name: 'AI & integrations', items: 'OpenAI API · GNews API · Jira REST APIs' },
]

function SectionLabel({ number, children }: { number: string; children: string }) {
  return (
    <p className="section-label">
      <span>{number}</span>
      <span className="section-label-line" />
      {children}
    </p>
  )
}

function Reveal({ children, className = '', delay = 0, once = true }: { children: React.ReactNode; className?: string; delay?: number; once?: boolean }) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.12 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

function ProjectArtwork({ kind }: { kind: string }) {
  if (kind === 'summarai') {
    return (
      <div className="artwork artwork-summarai" aria-hidden="true">
        <div className="artwork-topline"><span>SUMMARAI</span><span>01 / AI</span></div>
        <div className="summarai-orbit"><span>words</span><i /><b>essence</b><i /><span>ideas</span></div>
        <div className="artwork-caption">TEXT, DISTILLED.</div>
      </div>
    )
  }

  if (kind === 'jira') {
    return (
      <div className="artwork artwork-jira" aria-hidden="true">
        <div className="artwork-topline"><span>SPRINT / REPORT</span><span>03</span></div>
        <div className="report-lines"><span>JIRA DATA</span><i /><i /><i /><span>FIELD MAP</span><i /><i /><span>EXCEL OUTPUT</span><b><ArrowDownRight size={16} /></b></div>
      </div>
    )
  }

  if (kind === 'crm') {
    return (
      <div className="artwork artwork-crm" aria-hidden="true">
        <div className="artwork-topline"><span>CRM POC / TRAINING</span><span>02</span></div>
        <div className="crm-diagram">
          <div className="crm-diagram-node"><span>01</span><strong>Customer<br />management</strong></div>
          <i />
          <div className="crm-diagram-node"><span>02</span><strong>Interaction<br />tracking</strong></div>
          <i />
          <div className="crm-diagram-node crm-access-node"><span>03</span><strong>Authentication<br />&amp; role access</strong></div>
        </div>
        <div className="crm-stackline">SPRING BOOT <i /> ANGULAR <i /> MYSQL</div>
      </div>
    )
  }

  return null
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [navVisible, setNavVisible] = useState(true)
  const [theme, setTheme] = useState<Theme>(() => document.documentElement.dataset.theme === 'light' ? 'light' : 'dark')
  const menuOpenRef = useRef(menuOpen)
  const anchorNavigationRef = useRef(false)
  const navigationReleaseTimerRef = useRef<number | null>(null)
  menuOpenRef.current = menuOpen
  const hasResume = __RESUME_PDF_AVAILABLE__
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>('main > section[id]')
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveSection(entry.target.id)
      })
    }, { rootMargin: '-24% 0px -62% 0px', threshold: 0 })

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (reduceMotion) {
      setNavVisible(true)
      return
    }

    let previousY = window.scrollY
    let accumulatedDelta = 0
    const header = document.querySelector<HTMLElement>('.site-header')

    const handleScroll = () => {
      const currentY = window.scrollY
      const delta = currentY - previousY
      previousY = currentY

      if (anchorNavigationRef.current) {
        accumulatedDelta = 0
        setNavVisible(true)

        if (navigationReleaseTimerRef.current !== null) {
          window.clearTimeout(navigationReleaseTimerRef.current)
        }
        navigationReleaseTimerRef.current = window.setTimeout(() => {
          anchorNavigationRef.current = false
          navigationReleaseTimerRef.current = null
        }, 180)
        return
      }

      if (currentY <= 64) {
        accumulatedDelta = 0
        setNavVisible(true)
        return
      }

      if (menuOpenRef.current || header?.querySelector(':focus-visible')) {
        accumulatedDelta = 0
        setNavVisible(true)
        return
      }

      if (accumulatedDelta !== 0 && Math.sign(delta) !== Math.sign(accumulatedDelta)) {
        accumulatedDelta = 0
      }
      accumulatedDelta += delta

      if (Math.abs(accumulatedDelta) >= 10) {
        setNavVisible(accumulatedDelta < 0)
        accumulatedDelta = 0
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (navigationReleaseTimerRef.current !== null) {
        window.clearTimeout(navigationReleaseTimerRef.current)
        navigationReleaseTimerRef.current = null
      }
      anchorNavigationRef.current = false
    }
  }, [reduceMotion])

  const handleSectionNavigation = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault()
    setNavVisible(true)

    const targetId = event.currentTarget.hash.slice(1)
    const target = document.getElementById(targetId)
    if (!target) return

    window.history.pushState(null, '', `#${targetId}`)
    setActiveSection(targetId)
    anchorNavigationRef.current = true
    requestAnimationFrame(() => {
      const headerHeight = document.querySelector<HTMLElement>('.site-header')?.offsetHeight ?? 0
      const targetTop = target.getBoundingClientRect().top + window.scrollY - headerHeight

      window.scrollTo({ top: Math.max(0, targetTop), behavior: reduceMotion ? 'auto' : 'smooth' })

      if (navigationReleaseTimerRef.current !== null) {
        window.clearTimeout(navigationReleaseTimerRef.current)
      }
      navigationReleaseTimerRef.current = window.setTimeout(() => {
        anchorNavigationRef.current = false
        navigationReleaseTimerRef.current = null
      }, 180)
    })
  }

  const toggleTheme = () => {
    const nextTheme: Theme = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = nextTheme
    document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')?.setAttribute('content', nextTheme === 'dark' ? '#171716' : '#f7f5f0')
    try {
      localStorage.setItem('portfolio-theme', nextTheme)
    } catch {
      // Theme switching still works when browser storage is unavailable.
    }
    setTheme(nextTheme)
  }

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">Skip to content</a>

      <header className={`site-header${navVisible ? ' is-visible' : ' is-hidden'}`} onFocusCapture={() => setNavVisible(true)}>
        <a href="#home" className="wordmark" aria-label="M. Mahesh, home" onClick={closeMenu}>
          <span className="wordmark-mark" aria-hidden="true">M.</span><span className="wordmark-name">Mahesh</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => <a key={item.href} href={item.href} onClick={handleSectionNavigation} aria-current={activeSection === item.href.slice(1) ? 'location' : undefined}>{item.label}</a>)}
        </nav>
        <div className="header-actions">
          <button
            className="theme-toggle"
            type="button"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            aria-pressed={theme === 'light'}
            onClick={toggleTheme}
          >
            {theme === 'dark' ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
          </button>
          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => {
              setNavVisible(true)
              setMenuOpen((open) => !open)
            }}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              id="mobile-navigation"
              className="mobile-nav"
              aria-label="Mobile navigation"
              initial={reduceMotion ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
            >
              {navigation.map((item) => <a key={item.href} href={item.href} onClick={(event) => { handleSectionNavigation(event); closeMenu() }} aria-current={activeSection === item.href.slice(1) ? 'location' : undefined}>{item.label}<ArrowUpRight size={15} /></a>)}
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <main id="main">
        <section className="hero section-wrap" id="home" aria-labelledby="hero-title">
          <div className="hero-copy">
            <Reveal>
              <p className="eyebrow"><span className="status-dot" /> PORTFOLIO / FULL STACK ENGINEER</p>
              <h1 id="hero-title">Building thoughtful<br />digital experiences<span className="accent-period">.</span></h1>
              <p className="hero-intro">I’m Mahesh Mantrala — a Full Stack Engineer focused on backend systems, useful products, and the possibilities of AI-powered applications.</p>
              <div className="hero-location"><MapPin size={15} strokeWidth={1.7} /> Bengaluru, India <span className="location-divider">/</span> 2+ years at Wipro</div>
              <div className="hero-ctas">
                <a className="button button-primary" href="#work">Explore selected work <ArrowUpRight size={16} /></a>
                <a className="button button-secondary" href="#contact">Get in touch <ArrowRight size={15} /></a>
                {hasResume && <a className="button button-resume" href={RESUME_URL} download="M-Mahesh-Resume.pdf" aria-label="Download M. Mahesh's resume PDF">Download Resume <ArrowDownRight size={16} /></a>}
              </div>
              <div className="hero-socials" aria-label="Professional links">
                <a href="https://www.linkedin.com/in/maheshmantrala8897/" target="_blank" rel="noreferrer"><Linkedin size={14} /> LinkedIn <ArrowUpRight size={11} /></a>
                <a href="https://github.com/maheshmantrala" target="_blank" rel="noreferrer"><Github size={14} /> GitHub <ArrowUpRight size={11} /></a>
              </div>
            </Reveal>
          </div>

          <Reveal className="hero-visual" delay={0.12}>
            <div className="portrait-frame">
              <img
                className="portrait-image"
                src="/images/profile/mahesh-profile.png"
                alt="M. Mahesh, Full Stack Engineer"
                fetchPriority="high"
              />
              <div className="portrait-frame-corner corner-tl" /><div className="portrait-frame-corner corner-tr" />
              <div className="portrait-frame-corner corner-bl" /><div className="portrait-frame-corner corner-br" />
            </div>
            <div className="visual-note"><span>FOCUS</span><strong>Backend engineering<br />AI-powered applications</strong></div>
          </Reveal>

          <div className="hero-bottomline" aria-label="Highlighted technologies">
            <span className="mono-label">CURRENT TOOLKIT</span>
            <span>Java</span><i /><span>SpringBoot</span><i /><span>React</span><i /><span>Node.js</span>
            <a href="#skills">View skills <ArrowDownRight size={14} /></a>
          </div>
        </section>

        <section className="about-section section-wrap section-space" id="about" aria-labelledby="about-title">
          <Reveal>
            <SectionLabel number="01">A little about me</SectionLabel>
            <div className="about-layout">
              <h2 id="about-title">Curiosity meets<br /><em>craft and clarity.</em></h2>
              <div className="about-copy">
                <p className="about-lead">I’m a Full Stack Engineer with over two years of professional experience at Wipro, building and supporting full-stack applications.</p>
                <p>My work spans backend APIs and services with Java, Spring Boot, Node.js, Express, and GraphQL, alongside frontend features with React and Angular. I’m especially drawn to backend engineering — designing reliable APIs, working with microservices, and improving how applications use data.</p>
                <p>I’m interested in growing as a backend-focused engineer and exploring how AI capabilities can become useful, thoughtfully built products.</p>
                <div className="about-signoff"><span className="signoff-rule" /> <span>M. MAHESH <i>·</i> BENGALURU, INDIA</span></div>
              </div>
            </div>
          </Reveal>
          <Reveal className="experience-strip" delay={0.08}>
            <div><span className="mono-label">PROFESSIONAL EXPERIENCE</span><strong>Project Engineer <span>at</span> Wipro</strong></div>
            <div><span className="mono-label">CLIENT PROJECTS</span><strong>CMO 360 <span>·</span> Field Asset & Maintenance Portal</strong></div>
            <div><span className="mono-label">AREAS OF INTEREST</span><strong>Backend systems <span>·</span> AI applications</strong></div>
          </Reveal>
        </section>

        <section className="skills-section section-wrap section-space" id="skills" aria-labelledby="skills-title">
          <Reveal>
            <SectionLabel number="02">Technical toolkit</SectionLabel>
            <div className="section-heading-row skills-heading">
              <h2 id="skills-title">Tools for making<br /><em>useful things.</em></h2>
              <p className="section-side-note">A selection of technologies from<br />professional and independent work.</p>
            </div>
          </Reveal>
          <div className="skill-list">
            {skillGroups.map((group, index) => (
              <Reveal key={group.name} delay={index * 0.025}>
                <div className="skill-row">
                  <span className="skill-index">0{index + 1}</span>
                  <h3>{group.name}</h3>
                  <p>{group.items}</p>
                  <ArrowUpRight className="skill-arrow" size={16} aria-hidden="true" />
                </div>
              </Reveal>
            ))}
          </div>
          <p className="skills-context">Technologies are drawn from professional experience and documented projects. Some resume-listed skills have no specific project context recorded.</p>
        </section>

        <section className="experience-section section-wrap section-space" id="experience" aria-labelledby="experience-title">
          <Reveal once={false}>
            <SectionLabel number="03">Professional experience</SectionLabel>
            <div className="section-heading-row">
              <h2 id="experience-title">Building across<br /><em>backend and full stack.</em></h2>
              <p className="section-side-note">Professional work and client assignments<br />within Wipro teams.</p>
            </div>
          </Reveal>

          <Reveal className="experience-company" once={false}>
            <div className="experience-company-heading">
              <span className="experience-kicker">COMPANY</span>
              <h3>Wipro</h3>
            </div>
            <div className="experience-company-summary">
              <span className="experience-kicker">COMPANY ROLE</span>
              <strong>Project Engineer</strong>
              <p>Over two years building and supporting full-stack and backend applications.</p>
            </div>
          </Reveal>

          <div className="experience-timeline" aria-label="Wipro client project assignments">
            <article className="experience-item">
              <span className="experience-node" aria-hidden="true" />
              <Reveal className="experience-card" once={false}>
                <div className="experience-card-meta"><span>CLIENT PROJECT</span><span>HP · WIPRO</span></div>
                <h3>CMO 360</h3>
                <p className="experience-project-role">Project role <span>Full Stack Developer</span></p>
                <p className="experience-overview">Supports contract lifecycle and billing workflows, including contract tracking and related user workflows.</p>
                <div className="experience-card-details">
                  <div>
                    <h4>Responsibilities &amp; contributions</h4>
                    <ul>
                      <li>Developed and maintained backend APIs with Node.js, Express, and GraphQL for contract lifecycle and billing workflows.</li>
                      <li>Personally implemented Redis caching for frequently used GraphQL queries to reduce database load and improve response times.</li>
                      <li>Built React components integrated with backend APIs for contract tracking and user workflows.</li>
                      <li>Added centralized exception handling and input validation.</li>
                      <li>Contributed to cross-team production support using Jira.</li>
                    </ul>
                  </div>
                  <div className="experience-tech">
                    <h4>Technologies</h4>
                    <ul className="tag-list" aria-label="CMO 360 technologies">
                      {['Node.js', 'Express', 'GraphQL', 'Redis', 'React', 'Jira'].map((technology) => <li key={technology}>{technology}</li>)}
                    </ul>
                  </div>
                </div>
              </Reveal>
            </article>

            <article className="experience-item">
              <span className="experience-node" aria-hidden="true" />
              <Reveal className="experience-card" once={false}>
                <div className="experience-card-meta"><span>CLIENT PROJECT</span><span>HALLIBURTON · WIPRO</span></div>
                <h3>Field Asset &amp; Maintenance Portal</h3>
                <p className="experience-overview">Supports oilfield equipment allocation, preventive maintenance schedules, and asset status tracking.</p>
                <div className="experience-card-details">
                  <div>
                    <h4>Responsibilities &amp; contributions</h4>
                    <ul>
                      <li>Developed Java and Spring Boot microservices and REST APIs for equipment allocation, maintenance schedules, and asset tracking.</li>
                      <li>Implemented JWT authentication and role-based access control for operational data.</li>
                      <li>Worked on relational schemas, queries, and entity persistence using Spring Data JPA and Hibernate with MySQL.</li>
                      <li>Worked on Angular dashboard views.</li>
                      <li>Contributed unit and API integration tests using JUnit, Mockito, and Postman.</li>
                    </ul>
                  </div>
                  <div className="experience-tech">
                    <h4>Technologies</h4>
                    <ul className="tag-list" aria-label="Field Asset and Maintenance Portal technologies">
                      {['Java 17', 'Spring Boot', 'Microservices', 'REST APIs', 'JWT', 'RBAC', 'Spring Data JPA', 'Hibernate', 'MySQL', 'Angular', 'JUnit', 'Mockito', 'Postman'].map((technology) => <li key={technology}>{technology}</li>)}
                    </ul>
                  </div>
                </div>
              </Reveal>
            </article>
          </div>
        </section>

        <section className="work-section section-wrap section-space" id="work" aria-labelledby="work-title">
          <Reveal>
            <SectionLabel number="04">Selected work</SectionLabel>
            <div className="section-heading-row">
              <h2 id="work-title">A few things I’ve<br /><em>helped bring to life.</em></h2>
              <p className="section-side-note">Independent builds, team initiatives<br />and client work — clearly attributed.</p>
            </div>
          </Reveal>
          <div className="project-grid">
            {projects.map((project, index) => (
              <Reveal key={project.name} className={`project-card project-card-${project.visual}`} delay={index * 0.08}>
                <ProjectArtwork kind={project.visual} />
                <div className="project-content">
                  <div className="project-meta"><span>{project.number} / 03</span><span>{project.type}</span></div>
                  <div className="project-title-row">
                    <h3>{project.name}</h3>
                    {project.href && <a className="project-link-icon" href={project.href} target="_blank" rel="noreferrer" aria-label={`${project.linkLabel}: ${project.name}`}><ArrowUpRight size={18} /></a>}
                  </div>
                  <p>{project.description}</p>
                  <ul className="tag-list" aria-label={`${project.name} technologies`}>
                    {project.stack.map((technology) => <li key={technology}>{technology}</li>)}
                  </ul>
                  {project.href && <a className="text-link" href={project.href} target="_blank" rel="noreferrer">{project.linkLabel} <ArrowUpRight size={14} /></a>}
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="writing-section section-wrap section-space" id="writing" aria-labelledby="writing-title">
          <Reveal>
            <SectionLabel number="05">Notes & writing</SectionLabel>
            <div className="writing-card">
              <div className="writing-index">04<span>—</span>01</div>
              <div><h2 id="writing-title">Good ideas deserve<br /><em>good words.</em></h2><p>There are no published articles to share just yet. When there are, you’ll find them here.</p></div>
              <span className="writing-mark" aria-hidden="true">“</span>
            </div>
          </Reveal>
        </section>

        <section className="contact-section section-wrap section-space" id="contact" aria-labelledby="contact-title">
          <Reveal>
            <SectionLabel number="06">Start a conversation</SectionLabel>
            <div className="contact-layout">
              <div><p className="eyebrow">OPEN TO GOOD CONVERSATIONS</p><h2 id="contact-title">Have something<br /><em>in mind?</em></h2></div>
              <div className="contact-copy">
                <p>I’m interested in thoughtful engineering, backend-focused opportunities, and practical AI applications.</p>
                <div className="contact-links" aria-label="Contact details and professional profiles">
                  <a className="contact-link" href="mailto:mantralamaheshkumar@gmail.com"><Mail size={17} /><span>Email</span><strong>mantralamaheshkumar@gmail.com</strong><ArrowUpRight size={15} /></a>
                  <a className="contact-link" href="tel:+918897670050"><Phone size={17} /><span>Phone</span><strong>+91 8897670050</strong><ArrowUpRight size={15} /></a>
                  <a className="contact-link" href="https://www.linkedin.com/in/maheshmantrala8897/" target="_blank" rel="noreferrer"><Linkedin size={17} /><span>LinkedIn</span><strong>Professional profile</strong><ArrowUpRight size={15} /></a>
                  <a className="contact-link" href="https://github.com/maheshmantrala" target="_blank" rel="noreferrer"><Github size={17} /><span>GitHub</span><strong>Code and projects</strong><ArrowUpRight size={15} /></a>
                </div>
                {hasResume && <a className="button button-resume contact-resume" href={RESUME_URL} download="M-Mahesh-Resume.pdf" aria-label="Download M. Mahesh's resume PDF">Download Resume <ArrowDownRight size={16} /></a>}
              </div>
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <a href="#home" className="footer-mark">M<span>.</span></a>
        <p>Thoughtfully built in Bengaluru, India.</p>
        <a className="back-top" href="#home">Back to top <ArrowUpRight size={14} /></a>
        <small>© {new Date().getFullYear()} M. Mahesh</small>
      </footer>
    </div>
  )
}

export default App
