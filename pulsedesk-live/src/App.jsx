import { useEffect, useRef, useState } from 'react';
import './App.css';

const LAYER_SCENES = [
  {
    id: 'pipeline',
    tab: 'Pipeline Flow',
    title: 'Multi-Stage Deal Motion',
    badge: '+41% Velocity',
    subtitle: 'Leads move cleanly from inquiry to close with live stage timers.',
    metricLeft: '$284,500',
    labelLeft: 'Active Pipeline',
    metricRight: '94.8%',
    labelRight: 'On-Time Follow-Up',
  },
  {
    id: 'automation',
    tab: 'Smart Triggers',
    title: 'Automated Team Sync',
    badge: '16 hrs/wk Saved',
    subtitle: 'Reminders, task handoffs, and status updates trigger automatically.',
    metricLeft: '1,420',
    labelLeft: 'Tasks Auto-Routed',
    metricRight: '2.4x',
    labelRight: 'Faster Response',
  },
  {
    id: 'insights',
    tab: 'Live Telemetry',
    title: 'Executive Growth Pulse',
    badge: 'Real-Time Sync',
    subtitle: 'Spot high-converting stages and bottlenecks at a single glance.',
    metricLeft: '68.4%',
    labelLeft: 'Win Efficiency',
    metricRight: '99.95%',
    labelRight: 'Uptime SLA',
  },
];

const CORE_CARDS = [
  {
    code: '01',
    tag: 'PIPELINE CORE',
    title: 'Visual Deal Stages',
    desc: 'Organize every prospect across structured stages with clear owners and zero missed follow-ups.',
  },
  {
    code: '02',
    tag: 'ANALYTICS CORE',
    title: 'Live Revenue Insights',
    desc: 'Track conversion momentum, weekly team output, and deal progression in real time.',
  },
  {
    code: '03',
    tag: 'CLIENT HUB',
    title: 'Unified Contact Timeline',
    desc: 'Keep conversations, notes, tasks, and account history connected in one fast workspace.',
  },
];

const PILLARS = [
  {
    title: 'Instant Lead Prioritization',
    text: 'Highlight high-intent inquiries automatically so your team acts while interest is peak.',
  },
  {
    title: 'Repeatable Follow-Up Rhythm',
    text: 'Turn every call or demo into clear next steps with smart reminders and checklists.',
  },
  {
    title: 'Smooth Client Handoff',
    text: 'Move closed accounts from sales to onboarding with complete context preserved.',
  },
];

const BENCHMARKS = [
  { label: 'First Follow-Up Under 15m', pct: 92 },
  { label: 'Proposals Sent On Schedule', pct: 87 },
  { label: 'Automated Workflow Coverage', pct: 81 },
];

const TESTIMONIALS = [
  {
    name: 'Nadia Rahman',
    role: 'Growth Lead, NovaCart',
    initials: 'NR',
    quote:
      'The layered pipeline view and live status updates made our daily sales standups sharper and much faster.',
  },
  {
    name: 'Tanvir Ahmed',
    role: 'Operations Head, CloudMint',
    initials: 'TA',
    quote:
      'Every team member sees exact next actions without digging through scattered sheets or chat threads.',
  },
  {
    name: 'Sadia Chowdhury',
    role: 'Client Success Lead, StudioK',
    initials: 'SC',
    quote:
      'Clean motion, crisp hierarchy, and practical workflows that our team adopted on day one.',
  },
];

const PRICING_TIERS = [
  {
    name: 'Starter',
    note: 'For small teams starting out',
    monthly: 0,
    yearly: 0,
    popular: false,
    perks: [
      'Up to 3 active pipelines',
      '1,000 contact records',
      'Task & reminder alerts',
      'Core reporting view',
      'Standard email support',
    ],
  },
  {
    name: 'Growth',
    note: 'Most popular deal',
    monthly: 19,
    yearly: 15,
    popular: true,
    perks: [
      'Unlimited custom pipelines',
      'Automated follow-up rules',
      'Live velocity analytics',
      'Custom stages & tags',
      'Priority chat support',
    ],
  },
  {
    name: 'Scale',
    note: 'For larger teams & orgs',
    monthly: 39,
    yearly: 29,
    popular: false,
    perks: [
      'Unlimited workspaces',
      'Role access & audit trail',
      'Automation playbooks',
      'Guided onboarding',
      '99.9% uptime SLA',
    ],
  },
];

const FAQ_COL_1 = [
  {
    q: 'How fast can our team set up PulseDesk?',
    a: 'You can create your pipeline stages, add contacts, and start tracking follow-ups in just a few minutes.',
  },
  {
    q: 'Is there a free trial on paid plans?',
    a: 'Yes, paid plans include a 14-day free trial with no credit card required to explore.',
  },
  {
    q: 'Can we switch between Monthly and Yearly later?',
    a: 'Yes, you can switch billing cycles anytime from your plan settings.',
  },
];

const FAQ_COL_2 = [
  {
    q: 'What support options are included if we need help?',
    a: 'Clear guides, email support, and priority assistance are available across plans.',
  },
  {
    q: 'Does the interface work across different screen sizes?',
    a: 'Yes, the layout adapts cleanly across desktop, tablet, and mobile screens.',
  },
  {
    q: 'What are the main benefits of using PulseDesk?',
    a: 'Faster follow-ups, structured deal stages, live analytics, and smoother team coordination.',
  },
];

export function App() {
  const wrapRef = useRef(null);
  const [sceneIdx, setSceneIdx] = useState(0);
  const [activeCard, setActiveCard] = useState(0);
  const [yearly, setYearly] = useState(false);
  const [open1, setOpen1] = useState(0);
  const [open2, setOpen2] = useState(-1);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState('');
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const currentScene = LAYER_SCENES[sceneIdx];

  useEffect(() => {
    const id = setInterval(() => {
      setSceneIdx((prev) => (prev + 1) % LAYER_SCENES.length);
    }, 4500);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const root = wrapRef.current;
    if (!root) return;
    const nodes = root.querySelectorAll('.anim-reveal');
    if (!('IntersectionObserver' in window)) {
      nodes.forEach((n) => n.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    nodes.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);

  const handleStageMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * 16, y: ny * 16 });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  const handleForm = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;
    setSubmitted(trimmed);
    setEmail('');
  };

  return (
    <div ref={wrapRef} className="aura-shell">
      {/* Header */}
      <header className="aura-header">
        <div className="aura-container aura-nav">
          <a href="#home" className="aura-brand">
            <span className="aura-mark" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span>
              PulseDesk<em className="aura-dot">.</em>
            </span>
          </a>

          <nav className="aura-links">
            <a href="#home">Home</a>
            <a href="#features">Features</a>
            <a href="#solutions">Solutions</a>
            <a href="#pricing">Pricing</a>
            <a href="#faq">FAQ</a>
            <a href="#contact">Contact</a>
          </nav>

          <a href="#contact" className="aura-btn aura-btn-glow aura-btn-sm">
            Get a Demo
          </a>
        </div>
      </header>

      {/* Hero with Overlapping Layered Animated Visuals */}
      <section id="home" className="aura-hero">
        <div className="aura-orb orb-teal" aria-hidden="true" />
        <div className="aura-orb orb-amber" aria-hidden="true" />
        <div className="aura-orb orb-indigo" aria-hidden="true" />

        <div className="aura-container aura-hero-grid">
          <div className="aura-hero-left anim-reveal is-in">
            <span className="aura-eyebrow">Layered CRM Workspace</span>
            <h1>
              Elevate Your Customer Relationships with{' '}
              <span className="aura-grad-text">PulseDesk</span>
            </h1>
            <p className="aura-lead">
              Turn scattered customer threads, follow-up tasks, and deal stages
              into one smooth, animated workspace built for modern teams.
            </p>

            <div className="aura-cta-row">
              <a href="#contact" className="aura-btn aura-btn-glow">
                Get a Demo
              </a>
              <a href="#pricing" className="aura-btn aura-btn-glass">
                Get Started Free
              </a>
            </div>

            {/* Interactive Layer Switcher Strip */}
            <div className="aura-layer-switcher" role="tablist" aria-label="View layers">
              {LAYER_SCENES.map((sc, idx) => (
                <button
                  key={sc.id}
                  type="button"
                  role="tab"
                  aria-selected={sceneIdx === idx}
                  className={`aura-switch-tab ${sceneIdx === idx ? 'is-active' : ''}`}
                  onClick={() => setSceneIdx(idx)}
                >
                  {sc.tab}
                </button>
              ))}
            </div>
          </div>

          {/* Stacked / Overlapping Moving Visual Layers */}
          <div
            className="aura-stack-stage anim-reveal is-in"
            onMouseMove={handleStageMove}
            onMouseLeave={resetTilt}
          >
            {/* Back Layer Graphic */}
            <div
              className="stack-layer layer-back"
              style={{
                transform: `translate3d(${tilt.x * -0.9}px, ${tilt.y * -0.9}px, 0) rotate(-3deg)`,
              }}
            >
              <svg viewBox="0 0 360 220" className="layer-svg" aria-hidden="true">
                <defs>
                  <linearGradient id="waveGradA" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#14b8a6" stopOpacity="0.45" />
                    <stop offset="100%" stopColor="#6366f1" stopOpacity="0.35" />
                  </linearGradient>
                </defs>
                <circle cx="295" cy="54" r="46" fill="url(#waveGradA)" />
                <path
                  d="M20 165 Q 110 85, 200 135 T 340 75"
                  fill="none"
                  stroke="#2dd4bf"
                  strokeWidth="3"
                  strokeDasharray="6 6"
                />
              </svg>
            </div>

            {/* Middle Primary Visual Card */}
            <div
              className="stack-layer layer-mid"
              style={{
                transform: `translate3d(${tilt.x * 0.45}px, ${tilt.y * 0.45}px, 0)`,
              }}
            >
              <div className="mid-card-top">
                <span className="mid-live-dot" />
                <span>{currentScene.title}</span>
                <em className="mid-badge">{currentScene.badge}</em>
              </div>
              <p className="mid-card-sub">{currentScene.subtitle}</p>

              <div className="mid-metrics-row">
                <div className="mid-stat">
                  <strong>{currentScene.metricLeft}</strong>
                  <span>{currentScene.labelLeft}</span>
                </div>
                <div className="mid-stat">
                  <strong>{currentScene.metricRight}</strong>
                  <span>{currentScene.labelRight}</span>
                </div>
              </div>

              <div className="mid-bars">
                <span style={{ height: '45%' }} />
                <span style={{ height: '72%' }} />
                <span style={{ height: '58%' }} />
                <span style={{ height: '90%' }} />
                <span style={{ height: '76%' }} />
                <span style={{ height: '100%' }} />
              </div>
            </div>

            {/* Top Overlapping Floating Card 1 */}
            <div
              className="stack-layer layer-top-left"
              style={{
                transform: `translate3d(${tilt.x * 1.15}px, ${tilt.y * 1.15}px, 0)`,
              }}
            >
              <span className="mini-kicker">Deal Momentum</span>
              <strong>+38.4%</strong>
              <small>Weekly conversion lift</small>
            </div>

            {/* Top Overlapping Floating Card 2 */}
            <div
              className="stack-layer layer-top-right"
              style={{
                transform: `translate3d(${tilt.x * -1.2}px, ${tilt.y * 1.1}px, 0)`,
              }}
            >
              <div className="queue-line">
                <span className="q-avatar">NR</span>
                <div>
                  <strong>Nadia Rahman</strong>
                  <small>Follow-up queued</small>
                </div>
              </div>
              <div className="queue-line">
                <span className="q-avatar q-alt">TA</span>
                <div>
                  <strong>Tanvir Ahmed</strong>
                  <small>Proposal reviewed</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Features Section */}
      <section id="features" className="aura-section">
        <div className="aura-container">
          <div className="aura-head-row anim-reveal">
            <h2>Core Features of Our CRM Application</h2>
            <p>
              Essential tools and structured workflows designed to organize
              customer relationships, speed up follow-ups, and boost growth.
            </p>
          </div>

          <div className="aura-three-grid anim-reveal">
            {CORE_CARDS.map((card, idx) => (
              <article
                key={card.code}
                className={`aura-feature-card ${activeCard === idx ? 'is-selected' : ''}`}
                onMouseEnter={() => setActiveCard(idx)}
                onClick={() => setActiveCard(idx)}
              >
                <div className="feat-top">
                  <span className="feat-tag">{card.tag}</span>
                  <span className="feat-num">{card.code}</span>
                </div>
                <div className="feat-icon" aria-hidden="true">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M4 18V6M10 18v-7M16 18V8M21 18v-4"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <h3>{card.title}</h3>
                <p>{card.desc}</p>
                <a href="#solutions" className="feat-link">
                  Learn More ↗
                </a>
              </article>
            ))}
          </div>

          <div className="aura-dots">
            {CORE_CARDS.map((card, idx) => (
              <button
                key={card.code}
                type="button"
                aria-label={card.title}
                className={`aura-dot-btn ${activeCard === idx ? 'is-active' : ''}`}
                onClick={() => setActiveCard(idx)}
              />
            ))}
          </div>

          <div className="aura-trust anim-reveal">
            <span>Already Joined 15K+ Teams Using PulseDesk</span>
            <div className="aura-logos">
              <span>Google</span>
              <span>NovaCart</span>
              <span>CloudMint</span>
              <span>Finexia</span>
              <span>StudioK</span>
              <span>VeloPay</span>
            </div>
          </div>
        </div>
      </section>

      {/* Overlapping Layered Solutions Section */}
      <section id="solutions" className="aura-section aura-section-alt">
        <div className="aura-container aura-two-grid">
          <div className="aura-layered-duo anim-reveal">
            <div className="duo-card duo-back-card">
              <span className="duo-label">Pipeline Stages</span>
              <div className="stage-pills">
                <span>Lead Captured</span>
                <span className="active-pill">Demo Scheduled</span>
                <span>Proposal Sent</span>
              </div>
              <p>
                Every client card moves smoothly across stages with automatic
                next-step prompts.
              </p>
            </div>

            <div className="duo-card duo-front-card">
              <div className="duo-front-head">
                <div>
                  <small>Sales Growth</small>
                  <strong>+28.6%</strong>
                </div>
                <span className="duo-chip">Active Sync</span>
              </div>
              <p>
                Real-time visibility across client calls, tasks, and deal
                milestones in one unified view.
              </p>
            </div>
          </div>

          <div className="aura-side-copy anim-reveal">
            <h2>Upgrade Your Business with Our CRM Solution</h2>
            <div className="aura-pillars">
              {PILLARS.map((p, i) => (
                <div key={p.title} className="aura-pillar-item">
                  <span className="pillar-badge">0{i + 1}</span>
                  <div>
                    <h3>{p.title}</h3>
                    <p>{p.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Automation & Benchmarks + Reviews */}
      <section className="aura-section">
        <div className="aura-container aura-two-grid aura-flip">
          <div className="aura-side-copy anim-reveal">
            <h2>Automate tasks to increase efficiency and reduce manual effort</h2>
            <p className="aura-subtext">
              Gain precise insights for your team with organized tracking and
              timely reminders based on live activity.
            </p>
            <ul className="aura-checks">
              <li>Actionable Insights</li>
              <li>Enhanced Decision-Making</li>
              <li>Improved Efficiency</li>
            </ul>
            <a href="#pricing" className="aura-btn aura-btn-glow">
              Learn More ↗
            </a>
          </div>

          <div className="aura-bench-card anim-reveal">
            <h3>Live Team Benchmarks</h3>
            <p>Automated tracking across daily follow-ups &amp; proposals</p>
            <div className="bench-list">
              {BENCHMARKS.map((b) => (
                <div key={b.label} className="bench-row">
                  <div className="bench-meta">
                    <span>{b.label}</span>
                    <strong>{b.pct}%</strong>
                  </div>
                  <div className="bench-track">
                    <div className="bench-fill" style={{ width: `${b.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Customer Reviews */}
        <div className="aura-container aura-reviews-wrap">
          <div className="aura-center anim-reveal">
            <h2>Customer Reviews and Success Stories</h2>
          </div>

          <div className="aura-three-grid anim-reveal">
            {TESTIMONIALS.map((t) => (
              <article key={t.name} className="aura-review-card">
                <div className="rev-top">
                  <span className="rev-avatar">{t.initials}</span>
                  <div>
                    <strong>{t.name}</strong>
                    <span>{t.role}</span>
                  </div>
                </div>
                <p>{t.quote}</p>
                <div className="rev-stars" aria-label="5 out of 5 stars">
                  ★★★★★
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="aura-section aura-section-alt">
        <div className="aura-container">
          <div className="aura-center anim-reveal">
            <h2>Transparent pricing plans, find the perfect fit for your needs</h2>

            <div className="aura-billing-toggle">
              <span className={!yearly ? 'is-bold' : ''}>Monthly</span>
              <button
                type="button"
                role="switch"
                aria-checked={yearly}
                aria-label="Toggle yearly billing"
                className={`aura-toggle ${yearly ? 'is-on' : ''}`}
                onClick={() => setYearly((prev) => !prev)}
              >
                <span className="aura-knob" />
              </button>
              <span className={yearly ? 'is-bold' : ''}>
                Yearly <em className="aura-save">Save 20%</em>
              </span>
            </div>
          </div>

          <div className="aura-three-grid anim-reveal">
            {PRICING_TIERS.map((tier) => {
              const price = yearly ? tier.yearly : tier.monthly;
              return (
                <article
                  key={tier.name}
                  className={`aura-price-card ${tier.popular ? 'is-popular' : ''}`}
                >
                  {tier.popular && (
                    <span className="aura-ribbon">Most Popular</span>
                  )}
                  <h3>{tier.name}</h3>
                  <p className="price-note">{tier.note}</p>
                  <div className="price-val">
                    <strong>${price}</strong>
                    <span>/monthly</span>
                  </div>
                  <ul className="price-list">
                    {tier.perks.map((perk) => (
                      <li key={perk}>{perk}</li>
                    ))}
                  </ul>
                  <a
                    href="#contact"
                    className={`aura-btn ${tier.popular ? 'aura-btn-light-solid' : 'aura-btn-glass'} aura-btn-block`}
                  >
                    Choose Plan
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ 2-Column */}
      <section id="faq" className="aura-section">
        <div className="aura-container">
          <div className="aura-center anim-reveal">
            <h2>Answers to Your Frequently Asked Questions</h2>
          </div>

          <div className="aura-faq-grid anim-reveal">
            <div className="aura-faq-col">
              {FAQ_COL_1.map((item, idx) => {
                const isOpen = open1 === idx;
                return (
                  <div key={item.q} className="aura-faq-item">
                    <button
                      type="button"
                      className="aura-faq-btn"
                      aria-expanded={isOpen}
                      onClick={() => setOpen1(isOpen ? -1 : idx)}
                    >
                      <span>{item.q}</span>
                      <strong>{isOpen ? '−' : '+'}</strong>
                    </button>
                    {isOpen && <p className="aura-faq-ans">{item.a}</p>}
                  </div>
                );
              })}
            </div>

            <div className="aura-faq-col">
              {FAQ_COL_2.map((item, idx) => {
                const isOpen = open2 === idx;
                return (
                  <div key={item.q} className="aura-faq-item">
                    <button
                      type="button"
                      className="aura-faq-btn"
                      aria-expanded={isOpen}
                      onClick={() => setOpen2(isOpen ? -1 : idx)}
                    >
                      <span>{item.q}</span>
                      <strong>{isOpen ? '−' : '+'}</strong>
                    </button>
                    {isOpen && <p className="aura-faq-ans">{item.a}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section id="contact" className="aura-section aura-no-top">
        <div className="aura-container">
          <div className="aura-cta-banner anim-reveal">
            <h2>
              Ready to enhance your sales &amp; customer satisfaction?
            </h2>

            <form className="aura-cta-form" onSubmit={handleForm}>
              <input
                type="email"
                required
                placeholder="Enter Your Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit" className="aura-btn aura-btn-glow">
                Sign Up Free
              </button>
            </form>

            {submitted ? (
              <p className="aura-sent">
                Workspace demo link prepared for <strong>{submitted}</strong>
              </p>
            ) : (
              <div className="aura-perks">
                <span>✓ No credit card needed</span>
                <span>✓ Free 14-day trial</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="aura-footer">
        <div className="aura-container aura-footer-grid">
          <div>
            <a href="#home" className="aura-brand">
              <span>
                PulseDesk<em className="aura-dot">.</em>
              </span>
            </a>
            <p className="aura-footer-about">
              PulseDesk turns lead tracking and client follow-ups into clear
              actionable workflows for modern teams.
            </p>
          </div>

          <div>
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#features">Features</a></li>
              <li><a href="#pricing">Pricing</a></li>
              <li><a href="#faq">FAQ</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4>Support</h4>
            <ul>
              <li><a href="#contact">Contact</a></li>
              <li><a href="#faq">Help</a></li>
              <li><a href="#solutions">Resources</a></li>
              <li><a href="#contact">Terms &amp; Condition</a></li>
            </ul>
          </div>

          <div>
            <h4>Contact Info</h4>
            <ul>
              <li>24/7 Support Center</li>
              <li>contact@pulsedesk.app</li>
              <li>+880 1700-000000</li>
              <li>10 am – 10 pm, Everyday</li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;