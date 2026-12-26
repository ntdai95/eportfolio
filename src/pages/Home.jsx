import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import PageTransition from '../components/PageTransition'
import AnimatedNumber from '../components/AnimatedNumber'
import SplitText from '../components/SplitText'
import MagneticWrap from '../components/MagneticWrap'
import { FadeIn, StaggerGrid, StaggerItem } from '../components/FadeIn'
import { useTypewriter } from '../hooks/useTypewriter'

const ROLES = ['Data Scientist', 'Machine Learning Engineer', 'Data Engineer', 'Software Engineer']

const TECHS = [
  'Python', 'SQL', 'Java', 'Go',
  'scikit-learn', 'XGBoost', 'CatBoost', 'PyTorch', 'MLflow', 'Optuna',
  'Apache Spark', 'Kafka', 'Cassandra', 'Docker', 'AWS',
  'Spring Boot', 'Flask', 'FastAPI', 'RAG', 'Qdrant', 'Sentence Transformers',
  'Neo4j', 'MongoDB', 'RabbitMQ', 'PySpark', 'FinTwitBERT', 'DistilBERT',
  'Ollama', 'Streamlit',
]

const heroContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14, delayChildren: 0.08 } },
}
const heroItem = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.4, 0, 0.2, 1] } },
}

function Home() {
  useEffect(() => { document.title = 'Tan Dai Ngo | SWE, MLE, Data Scientist & Data Engineer' }, [])
  const role = useTypewriter(ROLES, 80, 45, 2000)

  // Parallax on scroll
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const photoY = useTransform(scrollYProgress, [0, 1], ['0%', '22%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-6%'])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0])

  // Recruiters usually paste the address into their own mail client
  const [copied, setCopied] = useState(false)
  const copyEmail = () => {
    navigator.clipboard.writeText('ngotandai95@gmail.com').then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <PageTransition>
      {/* HERO */}
      <section ref={heroRef} className="section hero">
        <div className="hero-glow" aria-hidden="true" />
        <motion.div
          className="container hero-grid"
          variants={heroContainer}
          initial="hidden"
          animate="visible"
          style={{ opacity: heroOpacity }}
        >
          <motion.div className="hero-text" variants={heroItem} style={{ y: textY }}>
            <span className="badge-available">
              <span className="badge-pulse" />
              <span><span className="badge-seg">Available</span> · <span className="badge-seg">Co-op May 2027 – Apr 2028</span> · <span className="badge-seg">Canada (Remote OK)</span></span>
            </span>
            <h1 style={{ margin: '0 0 0.2rem' }}>
              <SplitText delay={0.35}>Tan Dai Ngo</SplitText>
            </h1>
            <p className="hero-kicker">
              <span aria-live="polite" aria-atomic="true">{role}</span><span className="type-cursor" aria-hidden="true" />
            </p>
            <p className="hero-subtitle">
              I am an Applied Data Science MEng candidate at UVic. Before that
              I spent nearly two years on backend services for <span className="nowrap">T-Mobile</span> through
              BeaconFire Inc. I am looking for a co-op or internship between May 2027 and April 2028 in
              software engineering, machine learning, data science, or data
              engineering, and I work mainly in Python, SQL and Spark.
            </p>

            <div className="hero-actions">
              <MagneticWrap>
                <a href="/documents/Ngo Tan Dai - Resume.pdf" target="_blank" rel="noreferrer" className="btn primary">
                  Resume (PDF) →
                </a>
              </MagneticWrap>
              <MagneticWrap>
                <Link to="/projects" className="btn primary">
                  View Projects →
                </Link>
              </MagneticWrap>
              <MagneticWrap>
                <a href="#contact" className="btn secondary">
                  Contact Me
                </a>
              </MagneticWrap>
            </div>

            <div className="metrics-strip">
              <div className="metric">
                <span className="metric-value">
                  <AnimatedNumber to={2} duration={1000} />
                </span>
                <span className="metric-label">Graduate Degrees</span>
              </div>
              <div className="metric">
                <span className="metric-value">
                  Nearly 2 Years
                </span>
                <span className="metric-label">Software Engineering Experience</span>
              </div>
              <div className="metric">
                <span className="metric-value">
                  <AnimatedNumber to={3} duration={1200} />
                </span>
                <span className="metric-label">Competitions</span>
              </div>
              <div className="metric">
                <span className="metric-value">
                  <AnimatedNumber to={8.78} from={8} decimals={2} suffix=" / 9.00" duration={1600} />
                </span>
                <span className="metric-label">Current GPA</span>
              </div>
            </div>
          </motion.div>

          <motion.div className="hero-photo-wrapper" variants={heroItem} style={{ y: photoY }}>
            <div className="hero-photo">
              <img src="/images/profile.jpg" alt="Photo of Tan Dai Ngo" fetchPriority="high" />
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* TECH MARQUEE */}
      <div className="marquee-section" aria-label="Technologies">
        <div className="marquee-track">
          {[...TECHS, ...TECHS].map((t, i) => (
            <span key={i} className="marquee-item">{t}</span>
          ))}
        </div>
      </div>

      {/* ABOUT */}
      <section className="section">
        <div className="container section-inner">
          <FadeIn><h2><span className="page-title">About</span></h2></FadeIn>
          <FadeIn delay={0.05}>
            <p>
              Economics was my first degree, and statistics came with it. I learned
              hypothesis testing at the University of Washington before I learned to
              program properly, and I still use it more than most of what came after.
            </p>
            <p>
              Next, I spent nearly two years supporting <span className="nowrap">T-Mobile</span> through BeaconFire
              Inc., building Java and Spring Boot REST services across five or more
              roaming microservices backed by Kafka and Cassandra. I traced defects
              across service boundaries, kept Cassandra queries under one second, and
              automated weekly Kafka retries for rejected roaming tests, cutting manual
              effort by 80%.
            </p>
            <p>
              I am now completing an MEng in Applied Data Science at the University of
              Victoria after earning an MS in Computer Science at the University of
              Chicago.
            </p>
            <p>
              The IoT benchmark initially leaked capture session identity. Once I split
              it honestly, PR-AUC fell from 0.981 to 0.125. On the ocean forecaster, a
              persistence baseline beat a model with an R² of 0.99975. I would rather
              find and report those results myself than have a reviewer find them later.
            </p>
            <p>
              I am looking for a co-op or internship in data science, machine learning,
              data engineering, or software development. I am available for a term
              beginning and ending between May 2027 and April 2028. My Canadian study
              permit includes employment authorization, so I do not require sponsorship.
            </p>
          </FadeIn>

          <StaggerGrid className="highlight-grid">
            <StaggerItem>
              <div className="card">
                <h3>Technical Skills</h3>
                <div className="skills-grid">
                  <div className="skill-row">
                    <span className="skill-label">Languages</span>
                    <div className="skill-tags">
                      <span className="tag">Python</span>
                      <span className="tag">Java</span>
                      <span className="tag">Go</span>
                      <span className="tag">SQL</span>
                      <span className="tag">Cypher</span>
                      <span className="tag">MATLAB</span>
                      <span className="tag">JavaScript</span>
                      <span className="tag">HTML</span>
                      <span className="tag">CSS</span>
                    </div>
                  </div>
                  <div className="skill-row">
                    <span className="skill-label">ML / DS</span>
                    <div className="skill-tags">
                      <span className="tag">PyTorch</span>
                      <span className="tag">scikit-learn</span>
                      <span className="tag">XGBoost</span>
                      <span className="tag">CatBoost</span>
                      <span className="tag">Sentence Transformers</span>
                      <span className="tag">DistilBERT</span>
                      <span className="tag">Optuna</span>
                      <span className="tag">MLflow</span>
                      <span className="tag">pandas</span>
                      <span className="tag">NumPy</span>
                      <span className="tag">Time Series</span>
                      <span className="tag">RAG</span>
                      <span className="tag">Ollama</span>
                    </div>
                  </div>
                  <div className="skill-row">
                    <span className="skill-label">Data Eng</span>
                    <div className="skill-tags">
                      <span className="tag">Apache Spark</span>
                      <span className="tag">PySpark</span>
                      <span className="tag">Kafka</span>
                      <span className="tag">RabbitMQ</span>
                      <span className="tag">Cassandra</span>
                      <span className="tag">MongoDB</span>
                      <span className="tag">MySQL</span>
                      <span className="tag">Neo4j</span>
                      <span className="tag">Qdrant</span>
                      <span className="tag">ETL Pipelines</span>
                    </div>
                  </div>
                  <div className="skill-row">
                    <span className="skill-label">Web &amp; APIs</span>
                    <div className="skill-tags">
                      <span className="tag">Spring Boot</span>
                      <span className="tag">Flask</span>
                      <span className="tag">FastAPI</span>
                      <span className="tag">React</span>
                      <span className="tag">REST APIs</span>
                      <span className="tag">OpenAPI</span>
                      <span className="tag">Microservices</span>
                      <span className="tag">Streamlit</span>
                    </div>
                  </div>
                  <div className="skill-row">
                    <span className="skill-label">DevOps</span>
                    <div className="skill-tags">
                      <span className="tag">Docker</span>
                      <span className="tag">AWS (EC2, S3)</span>
                      <span className="tag">Git</span>
                      <span className="tag">GitHub Actions</span>
                      <span className="tag">Jenkins</span>
                      <span className="tag">CI/CD</span>
                      <span className="tag">pytest</span>
                      <span className="tag">Splunk</span>
                    </div>
                  </div>
                </div>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="card">
                <h3>Selected Results</h3>
                <ul className="bullet-list">
                  <li>
                    Harmonized 10.8 million NOAA and Ocean Networks Canada observations into a 3.69 million row forecasting table, served through FastAPI.
                  </li>
                  <li>
                    Selected binary XGBoost for IoT intrusion detection on 206,000 network flows, reaching 99.5% recall at 0.94% FPR under a 1% false positive budget.
                  </li>
                  <li>
                    Published 27 versioned REST endpoints that four peer teams built against, backed by 71 pytest tests.
                  </li>
                  <li>
                    Split a marketplace into six Flask services with isolated MySQL schemas and routed durable messages through RabbitMQ.
                  </li>
                  <li>
                    Recovered 50 listener tags from song lyrics alone, where a MiniLM embedding baseline tied TF-IDF at micro F1 0.315.
                  </li>
                  <li>
                    Implemented the published Isolation Forest algorithm in NumPy over 1,093,203 eBird records processed with PySpark.
                  </li>
                  <li>
                    Placed in the top 250 of 1,500 participants in IMC's 64 Bids challenge and deployed a multi output regression service for the Shell.ai Hackathon 2025.
                  </li>
                </ul>
              </div>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      {/* EDUCATION */}
      <section className="section section-alt">
        <div className="container section-inner">
          <FadeIn><h2><span className="page-title">Education</span></h2></FadeIn>

          <StaggerGrid className="cards-grid">
            <StaggerItem as="article" className="card">
              <div className="activity-header">
                <div className="activity-photo-wrapper">
                  <div className="activity-photo">
                    <img src="/images/uvic-logo.png" alt="University of Victoria logo" loading="lazy" />
                  </div>
                </div>
                <div>
                  <h3>Master of Engineering (MEng), Applied Data Science (Co-op)</h3>
                  <p className="edu-meta">
                    University of Victoria · Sep 2025 –⁠ Apr 2028 (Expected)
                    <br />
                    GPA: 8.78 / 9.00
                  </p>
                </div>
              </div>
            </StaggerItem>

            <StaggerItem as="article" className="card">
              <div className="activity-header">
                <div className="activity-photo-wrapper">
                  <div className="activity-photo">
                    <img src="/images/uchicago-logo.png" alt="University of Chicago logo" loading="lazy" />
                  </div>
                </div>
                <div>
                  <h3>Master of Science (MS), Computer Science</h3>
                  <p className="edu-meta">
                    University of Chicago · Sep 2020 –⁠ Mar 2022
                  </p>
                </div>
              </div>
            </StaggerItem>

            <StaggerItem as="article" className="card">
              <div className="activity-header">
                <div className="activity-photo-wrapper">
                  <div className="activity-photo">
                    <img src="/images/uw-logo.png" alt="University of Washington logo" loading="lazy" />
                  </div>
                </div>
                <div>
                  <h3>Bachelor of Science (BS), Economics</h3>
                  <p className="edu-meta">
                    University of Washington · Sep 2015 –⁠ Aug 2019
                    <br />
                    Minors: Informatics, Applied Mathematics · GPA: 3.57 / 4.00
                    <br />
                    Certificate in Quantitative Managerial Economics · Annual Dean's List
                  </p>
                </div>
              </div>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      {/* RECENT EXPERIENCE */}
      <section className="section section-darker">
        <div className="container section-inner">
          <FadeIn><h2><span className="page-title">Recent Experience</span></h2></FadeIn>
          <StaggerGrid className="cards-grid">
            <StaggerItem as="article" className="card">
              <h3>Math and Computer Science Teacher</h3>
              <p className="edu-meta">
                APU American International Schools · Aug 2024 –⁠ Dec 2024 · Da Nang City, Vietnam
              </p>
              <ul className="bullet-list">
                <li>
                  Explained technical material to 50+ students with no prior
                  background, adjusting the pitch for each student in real time.
                </li>
                <li>
                  Designed progressive assignments on top-down design, object-oriented programming, and code modularity.
                </li>
                <li>
                  Mentored students one-on-one on debugging and algorithmic
                  reasoning by working through their own broken code.
                </li>
              </ul>
            </StaggerItem>

            <StaggerItem as="article" className="card">
              <h3>Software Developer</h3>
              <p className="edu-meta">
                T-Mobile (via BeaconFire Inc.) · Jun 2022 –⁠ Apr 2024 · Bellevue, WA, USA
              </p>
              <ul className="bullet-list">
                <li>
                  Developed and maintained REST endpoints across 5+ Roaming Business System microservices in Java and Spring Boot.
                </li>
                <li>
                  Automated reprocessing of rejected roaming tests with weekly Kafka retries, cutting manual effort by 80%.
                </li>
                <li>
                  Traced 20+ cross service defects to their root cause and deployed features via Jenkins across 50+ releases.
                </li>
                <li>
                  Tuned Cassandra queries across multiple data sources to respond in under 1 second, debugging in Splunk.
                </li>
              </ul>
            </StaggerItem>

            <StaggerItem as="article" className="card">
              <h3>Accounting Intern</h3>
              <p className="edu-meta">
                Better Business Tax &amp; Accounting Corporation · Feb 2020 –⁠ May 2020 · Renton, WA, USA
              </p>
              <ul className="bullet-list">
                <li>
                  Managed 30+ client datasets in QuickBooks, processing over 100 financial transactions each day.
                </li>
                <li>
                  Streamlined recurring payroll and tax reporting workflows, delivering 10+ monthly filings and quarterly compliance reports on schedule.
                </li>
                <li>
                  Architected profit and loss dashboards clients relied on to track cash flow and profitability month to month.
                </li>
              </ul>
            </StaggerItem>
          </StaggerGrid>

          <Link to="/experience" className="btn primary" style={{ marginTop: '1.5rem' }}>
            View full experience →
          </Link>
        </div>
      </section>

      {/* QUICK NAV */}
      <section className="section section-alt">
        <div className="container section-inner">
          <FadeIn><h2><span className="page-title">Explore My Work</span></h2></FadeIn>
          <StaggerGrid className="cards-grid three-col">
            <StaggerItem as="article" className="card">
              <h3>Projects</h3>
              <p className="muted">
                Twelve projects spanning network security, distributed data
                platforms, NLP, algorithmic trading, and financial modelling,
                most with GitHub code behind them.
              </p>
              <Link to="/projects" className="btn primary">
                View all projects →
              </Link>
            </StaggerItem>
            <StaggerItem as="article" className="card">
              <h3>Hackathons</h3>
              <p className="muted">
                Shell.ai's fuel blending challenge, IMC's 64 Bids trading
                competition, and the 48 hour Uncommon Hacks hackathon.
              </p>
              <Link to="/hackathons" className="btn primary">
                View hackathon work →
              </Link>
            </StaggerItem>
            <StaggerItem as="article" className="card">
              <h3>Credentials</h3>
              <p className="muted">
                Coursework from three universities, an Anthropic completion
                badge, a Google data analytics certificate, and honours spanning
                academics and competitive chess.
              </p>
              <Link to="/credentials" className="btn primary">
                View credentials →
              </Link>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      {/* CONTACT */}
      <section className="section" id="contact">
        <div className="container section-inner">
          <FadeIn><h2><span className="page-title">Get In Touch</span></h2></FadeIn>
          <FadeIn delay={0.08}>
            <div className="cta-card contact-card">
              <div className="contact-intro">
                <h3>Let's work together</h3>
                <p>
                  I am looking for a co-op or internship in data science, machine learning,
                  data engineering, or software engineering.
                </p>
                <dl className="contact-facts">
                  <div>
                    <dt>Term</dt>
                    <dd>May 2027 –⁠ Apr 2028</dd>
                  </div>
                  <div>
                    <dt>Location</dt>
                    <dd>Remote, or relocating anywhere in Canada</dd>
                  </div>
                  <div>
                    <dt>Authorization</dt>
                    <dd>Study permit includes employment authorization, no sponsorship needed</dd>
                  </div>
                </dl>
              </div>
              <ul className="contact-list">
                <li>
                  <a
                    href="mailto:ngotandai95@gmail.com"
                    className="contact-row primary"
                  >
                    <span className="contact-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg></span>
                    <span className="contact-text">
                      <span className="contact-label">Email</span>
                      <span className="contact-value">ngotandai95<wbr />@gmail.com</span>
                    </span>
                  </a>
                  <button type="button" className="contact-copy" onClick={copyEmail} aria-label={copied ? 'Email address copied' : 'Copy email address'}>
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/in/ntdai95"
                    target="_blank"
                    rel="noreferrer"
                    className="contact-row"
                  >
                    <span className="contact-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></svg></span>
                    <span className="contact-text">
                      <span className="contact-label">LinkedIn</span>
                      <span className="contact-value">linkedin.com/in/<wbr />ntdai95</span>
                    </span>
                    <span className="contact-arrow" aria-hidden="true">→</span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://github.com/ntdai95"
                    target="_blank"
                    rel="noreferrer"
                    className="contact-row"
                  >
                    <span className="contact-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg></span>
                    <span className="contact-text">
                      <span className="contact-label">GitHub</span>
                      <span className="contact-value">github.com/<wbr />ntdai95</span>
                    </span>
                    <span className="contact-arrow" aria-hidden="true">→</span>
                  </a>
                </li>
                <li>
                  <a
                    href="/documents/Ngo Tan Dai - Resume.pdf"
                    target="_blank"
                    rel="noreferrer"
                    className="contact-row"
                  >
                    <span className="contact-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" /><path d="M14 2v4a2 2 0 0 0 2 2h4" /><path d="M16 13H8" /><path d="M16 17H8" /><path d="M10 9H8" /></svg></span>
                    <span className="contact-text">
                      <span className="contact-label">Resume</span>
                      <span className="contact-value">One page PDF</span>
                    </span>
                    <span className="contact-arrow" aria-hidden="true">→</span>
                  </a>
                </li>
              </ul>
            </div>
          </FadeIn>
        </div>
      </section>
    </PageTransition>
  )
}

export default Home
