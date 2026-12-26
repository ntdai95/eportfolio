import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import PageTransition from '../components/PageTransition'
import { FadeIn, StaggerGrid } from '../components/FadeIn'
import TiltCard from '../components/TiltCard'

function Hackathons() {
  useEffect(() => { document.title = 'Hackathons | Tan Dai Ngo' }, [])
  return (
    <PageTransition>
      <section className="section">
        <div className="container section-inner">
          <FadeIn><h2><span className="page-title">Hackathons &amp; Coding Challenges</span></h2></FadeIn>

          <StaggerGrid className="cards-grid two-col">
            <TiltCard className="card project-card">
              <div className="project-card-img-wrap">
                <img src="/images/shell-fuel.jpg" alt="Refinery stacks lit at dusk" loading="lazy" />
              </div>
              <h3>End-to-End Multi-Output Fuel Blending System</h3>
              <p className="edu-meta">Shell.ai Hackathon 2025 · Jul 2025</p>
              <ul className="bullet-list">
                <li>
                  Built and deployed multi output regression across 10 blend properties through FastAPI on Dockerized AWS EC2.
                </li>
                <li>
                  Advanced CatBoost to deployment based on 5-fold cross-validation with a MAPE of 0.64 versus XGBoost’s 1.29.
                </li>
                <li>
                  Engineered entropy based mixture metrics and serialized preprocessing so training and inference stay consistent.
                </li>
              </ul>
              <div className="tag-list">
                <span className="tag">Python</span>
                <span className="tag">CatBoost</span>
                <span className="tag">XGBoost</span>
                <span className="tag">Exploratory Data Analysis</span>
                <span className="tag">Feature Engineering</span>
                <span className="tag">Docker</span>
                <span className="tag">AWS EC2</span>
              </div>
              <p style={{ marginTop: '1rem' }}>
                <a
                  href="https://github.com/ntdai95/Shell.ai-Hackathon-2025"
                  target="_blank"
                  rel="noreferrer"
                  className="btn primary"
                >
                  View GitHub code →
                </a>
              </p>
            </TiltCard>

            <TiltCard className="card project-card">
              <div className="project-card-img-wrap">
                <img src="/images/imc-trading.jpg" alt="Trading candlestick chart" loading="lazy" />
              </div>
              <h3>Order Book Parsing &amp; Options Optimization</h3>
              <p className="edu-meta">IMC 64 Bids Coding Challenge · Oct 2021</p>
              <ul className="bullet-list">
                <li>
                  Wrote Java solutions that stopped reading an order book once a trade was possible and found the most profitable flat options position.
                </li>
                <li>
                  Converted time to expiry into years for option math and rejected out of range prices and times instead of returning wrong answers.
                </li>
                <li>
                  Reached the final round, placing top 250 of 1,500 participants.
                </li>
              </ul>
              <div className="tag-list">
                <span className="tag">Java</span>
                <span className="tag">Algorithmic Trading</span>
                <span className="tag">Optimization</span>
              </div>
              <p style={{ marginTop: '1rem' }}>
                <a
                  href="https://github.com/ntdai95/IMC-64-Bids-Coding-Challenge"
                  target="_blank"
                  rel="noreferrer"
                  className="btn primary"
                >
                  View GitHub code →
                </a>
              </p>
            </TiltCard>

            <TiltCard className="card project-card">
              <div className="project-card-img-wrap">
                <img src="/images/koronakiller-game.jpg" alt="KoronaKiller hero, vaccine and virus characters from the game" loading="lazy" />
              </div>
              <h3>KoronaKiller (Team of 3)</h3>
              <p className="edu-meta">Uncommon Hacks 2021 · Apr 2021</p>
              <ul className="bullet-list">
                <li>
                  Built KoronaKiller with Python and Pygame, a 2D simulation modelling player health and event driven interactions in real time.
                </li>
                <li>
                  Implemented continuous background scrolling, randomized object spawning, and collision detection.
                </li>
                <li>
                  Shipped a working demo inside the 48 hour hackathon window.
                </li>
              </ul>
              <div className="tag-list">
                <span className="tag">Python</span>
                <span className="tag">Pygame / 2D</span>
                <span className="tag">Simulation</span>
              </div>
              <p style={{ marginTop: '1rem' }}>
                <a
                  href="https://devpost.com/software/koronakiller"
                  target="_blank"
                  rel="noreferrer"
                  className="btn primary"
                >
                  View on Devpost →
                </a>
              </p>
            </TiltCard>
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

export default Hackathons
