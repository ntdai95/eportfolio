import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import PageTransition from '../components/PageTransition'
import { FadeIn, StaggerGrid, StaggerItem } from '../components/FadeIn'

function Experience() {
  useEffect(() => { document.title = 'Experience | Tan Dai Ngo' }, [])
  return (
    <PageTransition>
      <section className="section">
        <div className="container section-inner">
          <FadeIn><h2><span className="page-title">Professional Experience</span></h2></FadeIn>

          <StaggerGrid className="timeline">
            <StaggerItem className="timeline-item">
              <article className="card">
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
                <div className="tag-list">
                  <span className="tag">Python</span>
                  <span className="tag">Algorithms</span>
                  <span className="tag">Data Structures</span>
                  <span className="tag">Web Development</span>
                  <span className="tag">Problem Solving</span>
                  <span className="tag">Analytical Thinking</span>
                  <span className="tag">Mentorship</span>
                </div>
              </article>
            </StaggerItem>

            <StaggerItem className="timeline-item">
              <article className="card">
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
                <div className="tag-list">
                  <span className="tag">Java</span>
                  <span className="tag">Spring Boot</span>
                  <span className="tag">Kafka</span>
                  <span className="tag">Cassandra</span>
                  <span className="tag">Jenkins</span>
                  <span className="tag">Splunk</span>
                  <span className="tag">MS Graph API</span>
                  <span className="tag">Data Pipelines</span>
                  <span className="tag">Automation</span>
                </div>
              </article>
            </StaggerItem>

            <StaggerItem className="timeline-item">
              <article className="card">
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
                <div className="tag-list">
                  <span className="tag">Data Analysis</span>
                  <span className="tag">QuickBooks</span>
                  <span className="tag">Automation</span>
                  <span className="tag">Financial Dashboards</span>
                  <span className="tag">Tax Reporting</span>
                </div>
              </article>
            </StaggerItem>
          </StaggerGrid>

          <p style={{ marginTop: '2.5rem', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            <strong>Interested in working together?</strong>
            <a href="mailto:ngotandai95@gmail.com" className="btn primary">Send Email</a>
            <a href="https://www.linkedin.com/in/ntdai95" target="_blank" rel="noreferrer" className="btn secondary">Connect on LinkedIn</a>
          </p>
          <Link to="/" className="back-link">← Back to home</Link>
        </div>
      </section>
    </PageTransition>
  )
}

export default Experience
