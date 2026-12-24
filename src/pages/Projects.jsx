import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import PageTransition from '../components/PageTransition'
import { FadeIn, StaggerGrid } from '../components/FadeIn'
import TiltCard from '../components/TiltCard'

function Projects() {
  useEffect(() => { document.title = 'Projects | Tan Dai Ngo' }, [])
  return (
    <PageTransition>
      <section className="section">
        <div className="container section-inner">
          <FadeIn><h2>Projects</h2></FadeIn>

          <StaggerGrid className="cards-grid two-col">
            <TiltCard className="card project-card">
              <div className="project-card-img-wrap">
                <img src="/images/ocean-data.jpg" alt="Ocean Data ML Platform with RAG" loading="lazy" />
              </div>
              <span className="featured-badge">★ Featured</span>
              <h3>Ocean Data ML Platform with RAG</h3>
              <p className="edu-meta">
                Personal Project
                <br />
                Feb 2026 – Mar 2026
              </p>
              <ul className="bullet-list">
                <li>
                  Harmonized 10.8 million NOAA and Ocean Networks Canada records into Bronze, Silver and Gold layers with lineage.
                </li>
                <li>
                  Cut air temperature RMSE by 48% against persistence in a fixed parameter positive control at twelve hours.
                </li>
                <li>
                  Served semantic search behind FastAPI, Qdrant and Ollama at hit@k 0.9 and term recall 0.85 on held out queries.
                </li>
              </ul>
              <div className="tag-list">
                <span className="tag">Python</span>
                <span className="tag">Apache Spark</span>
                <span className="tag">PySpark</span>
                <span className="tag">XGBoost</span>
                <span className="tag">Optuna</span>
                <span className="tag">MLflow</span>
                <span className="tag">RAG</span>
                <span className="tag">Vector Search</span>
                <span className="tag">Sentence Transformers</span>
                <span className="tag">Qdrant</span>
                <span className="tag">Ollama</span>
                <span className="tag">FastAPI</span>
                <span className="tag">Docker</span>
                <span className="tag">Streamlit</span>
              </div>
              <p style={{ marginTop: '1rem' }}>
                <a
                  href="https://github.com/ntdai95/Ocean-Data-ML-Platform-with-RAG"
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
                <img src="/images/ids-network.jpg" alt="Multi-Stage IoT Intrusion Detection" loading="lazy" />
              </div>
              <span className="featured-badge">★ Featured</span>
              <h3>Multi-Stage IoT Intrusion Detection (Team of 7)</h3>
              <p className="edu-meta">
                Capstone Project (ECE 592B)
                <br />
                University of Victoria, May 2026 – Aug 2026
              </p>
              <ul className="bullet-list">
                <li>
                  Compared six supervised classifiers on 206,000 CIC IoT-DIAD 2024 flows with preprocessing fit on training only.
                </li>
                <li>
                  Selected binary XGBoost under a 1% false positive budget, reaching 99.5% recall at 0.94% FPR and 0.989 PR-AUC.
                </li>
                <li>
                  Designed a four condition holdout that exposed capture session leakage, dropping PR-AUC from 0.981 to 0.125.
                </li>
              </ul>
              <div className="tag-list">
                <span className="tag">Python</span>
                <span className="tag">XGBoost</span>
                <span className="tag">scikit-learn</span>
                <span className="tag">Anomaly Detection</span>
                <span className="tag">Data Leakage Auditing</span>
                <span className="tag">Model Evaluation</span>
                <span className="tag">Network Security</span>
              </div>
              <p style={{ marginTop: '1rem' }}>
                <a
                  href="https://github.com/ntdai95/ECE592B-Capstone-Project"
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
                <img src="/images/reservation-system.jpeg" alt="Distributed Facility Reservation System" loading="lazy" />
              </div>
              <span className="featured-badge">★ Featured</span>
              <h3>Distributed Facility Reservation System (Team of 4)</h3>
              <p className="edu-meta">
                Applied Software Engineering (MPCS 51220)
                <br />
                University of Chicago, Apr 2021 – May 2021
              </p>
              <ul className="bullet-list">
                <li>
                  Delivered 27 versioned REST endpoints, published OpenAPI documentation and secured each behind session tokens.
                </li>
                <li>
                  Validated API, database, and booking logic with 71 pytest tests rerun on every code change across all three layers.
                </li>
                <li>
                  Negotiated one shared booking contract with four teams, then tested against the services they built independently.
                </li>
              </ul>
              <div className="tag-list">
                <span className="tag">Python</span>
                <span className="tag">FastAPI</span>
                <span className="tag">SQLite</span>
                <span className="tag">OpenAPI</span>
                <span className="tag">REST API</span>
                <span className="tag">pytest</span>
                <span className="tag">Distributed Systems</span>
                <span className="tag">Service Interoperability</span>
                <span className="tag">Database Design</span>
                <span className="tag">Session Authentication</span>
              </div>
              <p style={{ marginTop: '1rem' }}>
                <a
                  href="https://github.com/ntdai95/Distributed-Facility-Reservation-System"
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
                <img src="/images/auction-microservices.jpg" alt="Auction Marketplace Microservices" loading="lazy" />
              </div>
              <span className="featured-badge">★ Featured</span>
              <h3>Auction Marketplace Microservices (Team of 4)</h3>
              <p className="edu-meta">
                Topics in Software Engineering (MPCS 51205)
                <br />
                University of Chicago, Feb 2021 – Mar 2021
              </p>
              <ul className="bullet-list">
                <li>
                  Split a marketplace into six Flask services with isolated MySQL schemas, preventing changes from breaking callers.
                </li>
                <li>
                  Routed durable messages through RabbitMQ and stored them in MongoDB across six independently deployed services.
                </li>
                <li>
                  Containerized the full stack with 14 Docker containers, dependency ordered startup, and a shared bridge network.
                </li>
              </ul>
              <div className="tag-list">
                <span className="tag">Python</span>
                <span className="tag">Flask</span>
                <span className="tag">MySQL</span>
                <span className="tag">MongoDB</span>
                <span className="tag">RabbitMQ</span>
                <span className="tag">Docker Compose</span>
                <span className="tag">Microservices</span>
                <span className="tag">REST API</span>
              </div>
              <p style={{ marginTop: '1rem' }}>
                <a
                  href="https://github.com/ntdai95/Auction-Website"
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
                <img src="/images/lyrics-tagging.jpg" alt="Predicting Social Tags from Song Lyrics" loading="lazy" />
              </div>
              <span className="featured-badge">★ Featured</span>
              <h3>Predicting Social Tags from Song Lyrics (Team of 2)</h3>
              <p className="edu-meta">
                Music Retrieval Techniques (CSC 575)
                <br />
                University of Victoria, Oct 2026 – Dec 2026
              </p>
              <ul className="bullet-list">
                <li>
                  Trained one classifier per tag over 84,103 song lyrics, reaching micro F1 0.320 across 50 social tags.
                </li>
                <li>
                  Held out 1,723 artists so none spanned the split, which cost only 0.011 micro F1 and showed little artist leakage.
                </li>
                <li>
                  Measured a MiniLM embedding baseline that tied TF-IDF at micro F1 0.315, showing tag noise set the ceiling.
                </li>
              </ul>
              <div className="tag-list">
                <span className="tag">Python</span>
                <span className="tag">scikit-learn</span>
                <span className="tag">TF-IDF</span>
                <span className="tag">Transformers</span>
                <span className="tag">NLP</span>
                <span className="tag">Multi-Label Classification</span>
                <span className="tag">Logistic Regression</span>
                <span className="tag">Streamlit</span>
                <span className="tag">GitHub Actions</span>
                <span className="tag">Experimentation</span>
              </div>
              <p style={{ marginTop: '1rem' }}>
                <a
                  href="https://github.com/ntdai95/CSC575-Final-Project"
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
                <img src="/images/isolation-forest.jpg" alt="Anomaly Detection at Scale on Species Data" loading="lazy" />
              </div>
              <span className="featured-badge">★ Featured</span>
              <h3>Anomaly Detection at Scale on Species Data (Team of 3)</h3>
              <p className="edu-meta">
                Systems for Massive Datasets (CSC 502)
                <br />
                University of Victoria, Mar 2026 – Apr 2026
              </p>
              <ul className="bullet-list">
                <li>
                  Implemented the published Isolation Forest algorithm in NumPy on 1,093,203 eBird records, reaching ROC-AUC 0.67.
                </li>
                <li>
                  Stratified samples across eight quantile bins to preserve the data distribution and verify linear runtime scaling.
                </li>
                <li>
                  Identified geographic swamping in dense regions and proposed rank transformation plus local density subsampling.
                </li>
              </ul>
              <div className="tag-list">
                <span className="tag">Python</span>
                <span className="tag">NumPy</span>
                <span className="tag">PySpark</span>
                <span className="tag">Isolation Forest</span>
                <span className="tag">ROC-AUC</span>
                <span className="tag">Anomaly Detection</span>
                <span className="tag">Feature Engineering</span>
                <span className="tag">Stratified Sampling</span>
                <span className="tag">Data Pipeline</span>
                <span className="tag">Experimentation</span>
              </div>
              <p style={{ marginTop: '1rem' }}>
                <a
                  href="https://github.com/ntdai95/CSC502-Final-Project"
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
                <img src="/images/stock-sentiment-analysis.jpg" alt="Stock Sentiment Analysis" loading="lazy" />
              </div>
              <h3>Stock Sentiment Analysis (Team of 4)</h3>
              <p className="edu-meta">
                Algorithms and Data Models (CSC 501)
                <br />
                University of Victoria, Nov 2025 – Dec 2025
              </p>
              <ul className="bullet-list">
                <li>
                  Processed 15,194 raw tweets and analyzed the 861 tied to 10 tech stocks, stored across both SQLite and Neo4j.
                </li>
                <li>
                  Tested engagement weighted sentiment against returns with Granger causality, significant only for NVIDIA.
                </li>
                <li>
                  Modelled equity volatility across major tech stocks with GARCH(1,1), showing persistent volatility clustering.
                </li>
              </ul>
              <div className="tag-list">
                <span className="tag">Python</span>
                <span className="tag">Neo4j</span>
                <span className="tag">SQLite</span>
                <span className="tag">Graph Analytics</span>
                <span className="tag">Time Series</span>
                <span className="tag">FinTwitBERT</span>
              </div>
              <p style={{ marginTop: '1rem' }}>
                <a
                  href="https://github.com/ntdai95/Resume-Projects/tree/main/Stock%20Sentiment%20Analysis"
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
                <img src="/images/parallel-engine.jpg" alt="Parallel Image Processing Engine" loading="lazy" />
              </div>
              <h3>Parallel Image Processing Engine</h3>
              <p className="edu-meta">
                Personal Project
                <br />
                Apr 2022 – May 2022
              </p>
              <ul className="bullet-list">
                <li>
                  Wrote a Go image engine applying grayscale, sharpening, blurring and edge detection through 2D convolution kernels.
                </li>
                <li>
                  Scaled the engine with fan-in/fan-out and bulk synchronous parallel models on goroutines, channels and WaitGroups.
                </li>
                <li>
                  Reduced runtime by 20% with fan-in/fan-out and by 30% with bulk synchronous execution on batches of over 30 images.
                </li>
              </ul>
              <div className="tag-list">
                <span className="tag">Go</span>
                <span className="tag">Concurrency</span>
                <span className="tag">Goroutines</span>
                <span className="tag">Channels</span>
                <span className="tag">Pipeline</span>
                <span className="tag">Parallel Computing</span>
                <span className="tag">Image Processing</span>
                <span className="tag">2D Convolution</span>
                <span className="tag">BSP</span>
              </div>
              <p style={{ marginTop: '1rem' }}>
                <a
                  href="https://github.com/ntdai95/Resume-Projects/tree/main/Parallel%20Image%20Processing%20Engine"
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
                <img src="/images/belay-chat.jpg" alt="Belay Real-Time Chat Application" loading="lazy" />
              </div>
              <h3>Belay Real-Time Chat Application</h3>
              <p className="edu-meta">
                Web Development (MPCS 52553)
                <br />
                University of Chicago, Jan 2022 – Feb 2022
              </p>
              <ul className="bullet-list">
                <li>
                  Defined nested REST routes for channels, messages and threaded replies, called through fetch from a JavaScript client.
                </li>
                <li>
                  Stored users, channels, messages and membership across four SQLite tables with foreign key constraints enforced.
                </li>
                <li>
                  Secured accounts with hashed passwords and an authkey token, and made thread URLs shareable through the History API.
                </li>
              </ul>
              <div className="tag-list">
                <span className="tag">Python</span>
                <span className="tag">Flask</span>
                <span className="tag">SQLite</span>
                <span className="tag">JavaScript</span>
                <span className="tag">REST API</span>
                <span className="tag">Session Authentication</span>
              </div>
              <p style={{ marginTop: '1rem' }}>
                <a
                  href="https://github.com/ntdai95/Personal-Projects/tree/main/Belay"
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
                <img src="/images/ticket-triage.jpg" alt="Support Ticket Triage" loading="lazy" />
              </div>
              <h3>Support Ticket Triage (Team of 4)</h3>
              <p className="edu-meta">
                Selected Topics in Computer Engineering: AI (ECE 569A)
                <br />
                University of Victoria, May 2026 – Jun 2026
              </p>
              <ul className="bullet-list">
                <li>
                  Benchmarked TF-IDF with a linear SVM, retrieval kNN and DistilBERT on the same support ticket routing task.
                </li>
                <li>
                  Classified ticket type, priority and queue, where retrieval kNN at k=5 beat DistilBERT on queue, 0.702 against 0.597.
                </li>
                <li>
                  Shipped a Streamlit demo that shows the retrieved neighbor tickets behind each prediction.
                </li>
              </ul>
              <div className="tag-list">
                <span className="tag">Python</span>
                <span className="tag">scikit-learn</span>
                <span className="tag">DistilBERT</span>
                <span className="tag">TF-IDF</span>
                <span className="tag">kNN</span>
                <span className="tag">NLP</span>
                <span className="tag">Streamlit</span>
              </div>
              <p style={{ marginTop: '1rem' }}>
                <a
                  href="https://github.com/ntdai95/ECE569A-Final-Project"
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
                <img src="/images/loan-approval.jpg" alt="Loan Approval Classifier" loading="lazy" />
              </div>
              <h3>Loan Approval Classifier (Team of 6)</h3>
              <p className="edu-meta">
                Data Mining (CSC 503)
                <br />
                University of Victoria, Jul 2026 – Aug 2026
              </p>
              <ul className="bullet-list">
                <li>
                  Evaluated XGBoost and MLP classifiers across baseline, SMOTE, class weighting and a 12 qubit quantum transform.
                </li>
                <li>
                  Partitioned rows with Isolation Forest and pooled one specialist per partition as a mixture of experts.
                </li>
                <li>
                  Enforced a Fairlearn constraint balancing false positive and false negative rates across age and income.
                </li>
              </ul>
              <div className="tag-list">
                <span className="tag">Python</span>
                <span className="tag">scikit-learn</span>
                <span className="tag">XGBoost</span>
                <span className="tag">PennyLane</span>
                <span className="tag">Fairlearn</span>
                <span className="tag">SMOTE</span>
                <span className="tag">Imbalanced Classification</span>
                <span className="tag">Credit Risk</span>
              </div>
              <p style={{ marginTop: '1rem' }}>
                <a
                  href="https://github.com/ntdai95/CSC503-Final-Project"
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
                <img src="/images/crypto-trading-bot.jpg" alt="Bitcoin price history chart" loading="lazy" />
              </div>
              <h3>Automated Crypto Trading Bot</h3>
              <p className="edu-meta">
                Personal Project
                <br />
                Feb 2025 – Jul 2025
              </p>
              <ul className="bullet-list">
                <li>
                  Launched a mean reversion engine that buys 1% dips and sells on 2% rises over rolling one hour Coinbase price windows.
                </li>
                <li>
                  Added an EMA strategy that buys only when the 8 period EMA is above the 20 and price is above the 200 period EMA.
                </li>
                <li>
                  Backtested both strategies on four months of Coinbase data and deployed to AWS EC2 with CSV cooldowns and open trade caps.
                </li>
              </ul>
              <div className="tag-list">
                <span className="tag">Python</span>
                <span className="tag">Coinbase Advanced Trade API</span>
                <span className="tag">AWS EC2</span>
                <span className="tag">pandas</span>
                <span className="tag">Amazon SNS</span>
                <span className="tag">boto3</span>
                <span className="tag">Algorithmic Trading</span>
                <span className="tag">Automation</span>
              </div>
            </TiltCard>
          </StaggerGrid>

          <p style={{ marginTop: '2.5rem', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
            <strong>Interested in working together?</strong>
            <a href="mailto:ngotandai95@gmail.com" className="btn secondary">Send Email</a>
            <a href="https://linkedin.com/in/ntdai95" target="_blank" rel="noreferrer" className="btn secondary">Connect on LinkedIn</a>
          </p>
          <Link to="/" className="btn primary">← Back to home</Link>
        </div>
      </section>
    </PageTransition>
  )
}

export default Projects
