import { useState, useEffect } from 'react'
import './App.css'

/* ───── nav items ───── */
const navItems = [
  { label: 'Home', icon: '⌂' },
  { label: 'About', icon: 'ℹ' },
  { label: 'Articles', icon: '✎' },
  { label: 'Predictive Analytics', icon: '◎' },
]

/* ───── resource rows ───── */
const resources = [
  {
    key: 'resources',
    label: 'Resources',
    num: '01',
    title: 'Personalized Treatment',
    body: 'AI empowers healthcare providers to deliver personalized treatment plans.',
    tags: ['Healthcare', 'Effectiveness'],
  },
  {
    key: 'community',
    label: 'Community',
    num: '02',
    title: 'Predictive Analytics',
    body: 'AI can analyze patient data in real-time, allowing for early identification of potential health risks.',
    tags: ['Individual characteristics'],
  },
  {
    key: 'articles',
    label: 'Articles',
    num: '03',
    title: 'Clinical Insights',
    body: 'Evidence-based guidance from cutting-edge medical research and outcomes.',
    tags: ['Research', 'Innovation'],
  },
]

const strokeInsights = [
  {
    title: 'Key Risk Factors',
    points: ['High blood pressure', 'Diabetes and elevated glucose', 'Smoking and tobacco use'],
  },
  {
    title: 'Early Warning Signs',
    points: ['Face drooping', 'Arm weakness', 'Speech difficulty'],
  },
  {
    title: 'Prevention Focus',
    points: ['Regular blood pressure checks', 'Healthy diet and activity', 'Medication adherence'],
  },
  {
    title: 'When to Act',
    points: ['Treat symptoms as urgent', 'Call emergency services immediately', 'Do not wait for symptoms to pass'],
  },
]

const bmiInfo = {
  key: 'bmi',
  title: 'BMI (Body Mass Index)',
  image: '⚖️',
  summary: 'Useful range for many adults is 18.5 - 24.9.',
  note: 'Higher BMI is associated with increased stroke and cardiovascular risk.',
  details: [
    { range: 'Underweight', value: 'Below 18.5', risk: 'Low BMI risk, but nutritional concerns may apply' },
    { range: 'Normal Weight', value: '18.5 - 24.9', risk: 'Optimal range for most adults' },
    { range: 'Overweight', value: '25.0 - 29.9', risk: 'Increased cardiovascular and stroke risk' },
    { range: 'Obese', value: '30.0+', risk: 'Significantly elevated stroke and health risks' },
  ],
  tips: [
    'Calculate BMI using: weight (kg) / height (m)²',
    'Regular physical activity helps maintain healthy weight',
    'Diet and lifestyle changes can reduce stroke risk',
    'Consult healthcare provider for personalized guidance',
  ],
}

const healthMetrics = [
  {
    key: 'glucose',
    title: 'Glucose Level',
    image: '🩸',
    summary: 'Fasting glucose below 100 mg/dL is generally considered normal.',
    note: 'Persistently high glucose can damage blood vessels and raise stroke risk.',
  },
  {
    key: 'blood-pressure',
    title: 'Blood Pressure',
    image: '💓',
    summary: 'A common target is below 120/80 mmHg.',
    note: 'Uncontrolled hypertension is one of the strongest stroke risk factors.',
  },
]

const additionalInfo = [
  'Stroke risk increases with age, but younger adults can also be affected by uncontrolled risk factors.',
  'Stopping smoking and reducing alcohol intake can lower long-term stroke risk.',
  'Regular checkups help detect blood pressure, glucose, and cholesterol changes earlier.',
  'If warning signs appear suddenly, seek emergency care immediately using FAST guidance.',
]

/* ───── per-nav hero content ───── */
const heroData = {
  Home: {
    tag: 'Personalized treatment plans',
    heading: ['AI STROKE RISK PREDICTION:', 'FOR PREVENTIVE', 'HEALTHCARE'],
    subtitle:
      'With AI-powered diagnostics, we aim to enhance the accuracy and efficiency of disease detection',
    future: 'The future is now — ',
    futureBold: 'unlock the potential of ai',
    cards: [
      { icon: '📋', title: 'Research', text: 'Deeper insights into diseases and risk factors' },
      { icon: '👁', title: 'Analysis', text: 'Analyzing MRI scans, X-rays, pathology slides' },
    ],
  },
  About: {
    tag: 'Who we are',
    heading: ['ABOUT', 'SMARTCARE', 'SOLUTIONS'],
    subtitle:
      'We build AI-driven healthcare tools that support early risk detection, preventive care, and better clinical decisions.',
    future: 'Our mission — ',
    futureBold: 'make healthcare proactive and personalized',
    cards: [
      { icon: '🩺', title: 'Clinical Focus', text: 'Designed to assist healthcare professionals with actionable insights' },
      { icon: '🤝', title: 'Patient First', text: 'Centered on better outcomes through early intervention and guidance' },
    ],
  },
  Articles: {
    tag: 'Knowledge-driven care',
    heading: ['EVIDENCE-BASED', 'CLINICAL', 'ARTICLES'],
    subtitle:
      'Explore clinical pathways, prevention strategies, and data-backed recommendations',
    future: 'Stay informed — ',
    futureBold: 'browse the latest research',
    cards: [
      { icon: '📝', title: 'Clinical Notes', text: 'Summarized findings for faster decisions' },
      { icon: '📖', title: 'Guidelines', text: 'Updated best-practice references' },
    ],
  },
  'Predictive Analytics': {
    tag: 'Real-time risk intelligence',
    heading: ['PREDICTIVE', 'HEALTH', 'ANALYTICS'],
    subtitle:
      'Run model-based screening and detect potential stroke risk before it happens',
    future: 'Act early — ',
    futureBold: 'get real-time risk scores',
    cards: [
      { icon: '📊', title: 'Risk Scoring', text: 'Estimate stroke probability from patient factors' },
      { icon: '🛡', title: 'Action Plan', text: 'Recommendations tailored to each patient' },
    ],
  },
}

/* ═══════════════════════ COMPONENT ═══════════════════════ */
function App() {
  const [activeNav, setActiveNav] = useState('Home')
  const [activeResource, setActiveResource] = useState('community')
  const [badgeAngle, setBadgeAngle] = useState(0)

  useEffect(() => {
    const id = setInterval(() => setBadgeAngle((a) => a + 0.25), 30)
    return () => clearInterval(id)
  }, [])

  const hero = heroData[activeNav]
  const activeRes = resources.find((r) => r.key === activeResource)
  const secondRes = resources.find((r) => r.key !== activeResource)

  const scrollToInsights = () =>
    document.getElementById('insights-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  const scrollToFooter = () =>
    document.getElementById('site-footer')?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  const handleNavClick = (label) => {
    if (label === 'Predictive Analytics') {
      setActiveNav(label)
      scrollToInsights()
      return
    }
    setActiveNav(label)
  }

  return (
    <main className="page">
      {/* ═══ HERO SHELL ═══ */}
      <section className="hero-shell">
        <header className="topbar">
          <div className="brand">
            <span className="brand-icon">✦</span>
            <span className="brand-text">SmartCare<br /><strong>Solutions</strong></span>
          </div>

          <nav className="nav-pills">
            {navItems.map((n) => (
              <button
                key={n.label}
                type="button"
                className={`pill${activeNav === n.label ? ' active' : ''}`}
                onClick={() => handleNavClick(n.label)}
              >
                <span className="pill-ico">{n.icon}</span> {n.label}
              </button>
            ))}
          </nav>

          <button className="cta-btn" type="button" onClick={scrollToInsights}>
            <span className="cta-circle">→</span>
            Start now
            <span className="cta-chevrons"> › ›</span>
          </button>
        </header>

        <div className="hero-body">
          {/* LEFT */}
          <div className="hero-left">
            <p className="hero-tag">• {hero.tag} •</p>

            <h1 className="hero-h1">
              {hero.heading[0]}<br />
              <span className="heading-row-2">
                <span className="av-group">
                  <span className="av av-1" />
                  <span className="av av-2" />
                  <span className="av av-3" />
                </span>
                {hero.heading[1]}
              </span>
              <br />
              {hero.heading[2]}
            </h1>

            <p className="hero-sub">{hero.subtitle}</p>

            <div className="badge-wrap">
              <div className="circ-badge" style={{ transform: `rotate(${badgeAngle}deg)` }}>
                <svg viewBox="0 0 120 120" className="circ-svg">
                  <defs>
                    <path id="cp" d="M60,60 m-48,0 a48,48 0 1,1 96,0 a48,48 0 1,1 -96,0" />
                  </defs>
                  <text fontSize="10" fill="#334155">
                    <textPath href="#cp">
                      Functional • Dynamic • Responsive •&nbsp;
                    </textPath>
                  </text>
                </svg>
              </div>

              <p className="future-line">
                <span className="future-icon">⊙</span>
                {hero.future}<strong>{hero.futureBold}</strong>
              </p>
            </div>

            <div className="mini-cards">
              {hero.cards.map((c) => (
                <article key={c.title} className="mini-card">
                  <span className="mc-icon">{c.icon}</span>
                  <h4>{c.title}</h4>
                  <p>{c.text}</p>
                </article>
              ))}
            </div>

            <div className="socials">
              <a href="#" className="soc-btn" aria-label="Twitter">𝕏</a>
              <a href="#" className="soc-btn" aria-label="Facebook">f</a>
              <a href="#" className="soc-btn" aria-label="Instagram">▣</a>
            </div>
          </div>

          {/* RIGHT – wave */}
          <div className="hero-wave">
            <div className="wave-blob b1" />
            <div className="wave-blob b2" />
            <div className="wave-blob b3" />
            <div className="wave-blob b4" />
            <div className="wave-ribbon wr1" />
            <div className="wave-ribbon wr2" />
            <div className="wave-ribbon wr3" />

            {/* resource nav */}
            <aside className="res-card">
              {resources.map((r, idx) => (
                <button
                  key={r.key}
                  type="button"
                  className={`res-row${activeResource === r.key ? ' res-active' : ''}`}
                  onClick={() => setActiveResource(r.key)}
                >
                  <span className="res-label">{r.label} / {r.num}</span>
                  <span className="res-dots">
                    {resources.map((_, j) => (
                      <span key={j} className={`rdot${j === idx ? ' rdot-on' : ''}`} />
                    ))}
                  </span>
                  <span className="res-arrow">→</span>
                </button>
              ))}
            </aside>

            {/* feature cards */}
            <aside className="feat-card feat-top">
              <div className="fc-head">
                <span className="fc-icon">⚗</span>
                <h4>{activeRes?.title}</h4>
                <span className="fc-dots">⋯</span>
              </div>
              <p>{activeRes?.body}</p>
              <div className="fc-tags">
                {activeRes?.tags.map((t) => <span key={t} className="fc-tag">✦ {t}</span>)}
              </div>
            </aside>

            <aside className="feat-card feat-bottom">
              <div className="fc-head">
                <span className="fc-icon">◎</span>
                <h4>{secondRes?.title}</h4>
                <span className="fc-dots">⋯</span>
              </div>
              <p>{secondRes?.body}</p>
              <div className="fc-tags">
                {secondRes?.tags.map((t) => <span key={t} className="fc-tag">♡ {t}</span>)}
              </div>
            </aside>
          </div>
        </div>

        <div className="discover">
          <span>Discover more</span>
          <button type="button" className="scroll-mouse" onClick={scrollToInsights} aria-label="Scroll down">
            <span className="scroll-wheel" />
          </button>
        </div>
      </section>

      <section className="insights-shell" id="insights-section">
        <div className="insights-head">
          <p className="insights-kicker">Stroke Care Insights</p>
          <h2>Practical guidance for early stroke awareness</h2>
          <p>
            These quick insights highlight risk patterns, emergency warning signs, and preventive actions
            that support better stroke-related decisions.
          </p>
        </div>

        <div className="insights-grid">
          {strokeInsights.map((item) => (
            <article key={item.title} className="insight-card">
              <h3>{item.title}</h3>
              <ul>
                {item.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* ──── BMI Section ──── */}
        <div className="bmi-section">
          <div className="bmi-header">
            <div className="bmi-icon-box">⚖️</div>
            <div className="bmi-title-wrap">
              <h2 className="bmi-title">{bmiInfo.title}</h2>
              <p className="bmi-tag">Key Health Indicator</p>
            </div>
          </div>

          <div className="bmi-content">
            {/* BMI Visual Guide */}
            <div className="bmi-visual-guide">
              <svg viewBox="0 0 1000 500" className="bmi-svg">
                {/* Body Figure */}
                <circle cx="100" cy="80" r="25" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="1.5" />
                <ellipse cx="100" cy="170" rx="28" ry="55" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="1.5" />
                <ellipse cx="75" cy="260" rx="16" ry="70" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="1.5" />
                <ellipse cx="125" cy="260" rx="16" ry="70" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="1.5" />
                <ellipse cx="80" cy="400" rx="14" ry="50" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="1.5" />
                <ellipse cx="120" cy="400" rx="14" ry="50" fill="#cbd5e1" stroke="#94a3b8" strokeWidth="1.5" />

                {/* BMI Scale */}
                <g>
                  {/* Underweight - Blue */}
                  <rect x="200" y="150" width="140" height="80" rx="12" fill="#60a5fa" />
                  <text x="270" y="180" textAnchor="middle" fontSize="16" fontWeight="bold" fill="white">UNDERWEIGHT</text>
                  <text x="270" y="210" textAnchor="middle" fontSize="18" fontWeight="bold" fill="white">&lt;18.5</text>

                  {/* Normal Weight - Green */}
                  <rect x="350" y="150" width="140" height="80" rx="12" fill="#4ade80" />
                  <text x="420" y="180" textAnchor="middle" fontSize="16" fontWeight="bold" fill="white">NORMAL</text>
                  <text x="420" y="200" textAnchor="middle" fontSize="16" fontWeight="bold" fill="white">WEIGHT</text>
                  <text x="420" y="225" textAnchor="middle" fontSize="18" fontWeight="bold" fill="white">18.5-24.9</text>

                  {/* Overweight - Yellow */}
                  <rect x="500" y="150" width="140" height="80" rx="12" fill="#facc15" />
                  <text x="570" y="180" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#78350f">OVERWEIGHT</text>
                  <text x="570" y="210" textAnchor="middle" fontSize="18" fontWeight="bold" fill="#78350f">25-29.9</text>

                  {/* Obesity - Red */}
                  <rect x="650" y="150" width="140" height="80" rx="12" fill="#ef4444" />
                  <text x="720" y="180" textAnchor="middle" fontSize="16" fontWeight="bold" fill="white">OBESITY</text>
                  <text x="720" y="210" textAnchor="middle" fontSize="18" fontWeight="bold" fill="white">30+</text>
                </g>

                {/* Formula */}
                <text x="450" y="280" textAnchor="middle" fontSize="16" fontWeight="600" fill="#1e293b">BMI = weight (kg) / height (m²)</text>

                {/* Risk Icon */}
                <circle cx="850" cy="180" r="40" fill="#e0f2fe" stroke="#0369a1" strokeWidth="2" />
                <text x="850" y="200" textAnchor="middle" fontSize="28">⚡</text>
                <text x="850" y="240" textAnchor="middle" fontSize="14" fontWeight="600" fill="#0369a1">Stroke Risk</text>
                <text x="850" y="258" textAnchor="middle" fontSize="12" fill="#0369a1">Prediction AI</text>
              </svg>
            </div>

            {/* BMI Info Grid */}
            <div className="bmi-info-grid">
              <div className="bmi-details">
                <p className="bmi-desc">{bmiInfo.summary}</p>
                <p className="bmi-risk-note">{bmiInfo.note}</p>

                <div className="bmi-ranges">
                  <h4>BMI Categories & Risks</h4>
                  <div className="range-items">
                    {bmiInfo.details.map((item) => (
                      <div key={item.range} className="range-item">
                        <span className="range-label">{item.range}</span>
                        <span className="range-value">{item.value}</span>
                        <span className="range-risk">{item.risk}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bmi-tips">
                <h4>Healthy BMI Tips</h4>
                <ul className="bmi-tips-list">
                  {bmiInfo.tips.map((tip) => (
                    <li key={tip}>{tip}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* ──── Other Health Metrics ──── */}
        <div className="metrics-head">
          <h3>Additional Health Metrics</h3>
          <p>Track these values regularly to support stroke prevention decisions.</p>
        </div>

        <div className="metrics-grid">
          {healthMetrics.map((metric) => (
            <article key={metric.key} className="metric-card">
              <div className="metric-image" aria-hidden="true">{metric.image}</div>
              <h4>{metric.title}</h4>
              <p className="metric-summary">{metric.summary}</p>
              <p className="metric-note">{metric.note}</p>
            </article>
          ))}
        </div>

        <div className="metrics-head extra-info-head">
          <h3>Additional Information</h3>
          <p>General lifestyle and response tips that support stroke prevention.</p>
        </div>

        <ul className="extra-info-list">
          {additionalInfo.map((info) => (
            <li key={info}>{info}</li>
          ))}
        </ul>
      </section>

      <footer className="site-footer" id="site-footer">
        <p>© 2026 SmartCare Solutions · AI-Powered Healthcare Platform</p>
      </footer>
    </main>
  )
}

export default App
