import { useEffect, useRef, useState } from 'react';
import './App.css';
const imgHero = '/images/pic-1.jpg';
const imgWorkflow = '/images/pic-2.jpg';
const imgReview = '/images/pic-3.jpg';
const imgStats = '/images/pic-4.jpg';

const stageTabs = [
  {
    id: 'leads',
    label: 'Lead Flow',
    heading: 'Customer Lead & Deal Flow',
    badge: '+38% Growth',
    note: 'Track new leads, follow-up calls, and deal stages smoothly in one place.',
    statOneLabel: 'Active Leads',
    statOneValue: '248',
    statTwoLabel: 'Closing Rate',
    statTwoValue: '64%',
  },
  {
    id: 'tasks',
    label: 'Auto Tasks',
    heading: 'Smart Task Reminders',
    badge: 'Faster Sync',
    note: 'Keep team reminders and client follow-ups organized without manual notes.',
    statOneLabel: 'Daily Tasks',
    statOneValue: '92',
    statTwoLabel: 'On-Time Rate',
    statTwoValue: '94%',
  },
  {
    id: 'reports',
    label: 'Analytics',
    heading: 'Weekly Sales Overview',
    badge: 'Live View',
    note: 'Check weekly team progress and deal movement with simple visual bars.',
    statOneLabel: 'Pipeline Value',
    statOneValue: '$184k',
    statTwoLabel: 'Team Output',
    statTwoValue: '+29%',
  },
];

const featureList = [
  {
    title: 'Sales Pipeline Tracking',
    desc: 'Organize customer leads across stages and follow up at the right time.',
  },
  {
    title: 'Reporting & Analytics',
    desc: 'See clear weekly progress, conversion trends, and team performance easily.',
  },
  {
    title: 'Contact Management',
    desc: 'Keep client details, call notes, and follow-up history clean and searchable.',
  },
];

const benefitList = [
  {
    title: 'High-Quality Leads',
    desc: 'Capture and focus on genuine prospects so your team spends time where it counts.',
  },
  {
    title: 'Accelerate Sales',
    desc: 'Stay on top of next steps and close deals faster with structured follow-ups.',
  },
  {
    title: 'Create Customer Journey',
    desc: 'Give clients a smooth experience from first contact to ongoing support.',
  },
];

const progressItems = [
  { name: 'Lead Follow-Up Speed', value: 90 },
  { name: 'Deal Stage Completion', value: 84 },
  { name: 'Automated Reminders', value: 78 },
];

const reviewList = [
  {
    name: 'Nadia Rahman',
    role: 'Sales Lead, NovaCart',
    photo: imgHero,
    text: 'PulseDesk helps me track daily client follow-ups from my laptop without getting lost in messy sheets.',
  },
  {
    name: 'Tanvir Ahmed',
    role: 'Operations, CloudMint',
    photo: imgWorkflow,
    text: 'Everything feels clear and easy to follow. Our team checks deal stages every morning in minutes.',
  },
  {
    name: 'Sadia Chowdhury',
    role: 'Client Support, StudioK',
    photo: imgReview,
    text: 'Simple layout, smooth transitions, and practical features that fit everyday team work.',
  },
];

const pricingPlans = [
  {
    name: 'Starter',
    desc: 'For small teams getting started',
    monthly: 0,
    yearly: 0,
    popular: false,
    points: [
      'Up to 3 pipelines',
      '1,000 contacts',
      'Basic task reminders',
      'Standard email support',
    ],
  },
  {
    name: 'Growth',
    desc: 'Most popular plan',
    monthly: 19,
    yearly: 15,
    popular: true,
    points: [
      'Unlimited pipelines',
      'Automated follow-up rules',
      'Weekly sales reports',
      'Custom stages & tags',
      'Priority chat support',
    ],
  },
  {
    name: 'Scale',
    desc: 'For growing teams',
    monthly: 39,
    yearly: 29,
    popular: false,
    points: [
      'Unlimited team members',
      'Role & activity log',
      'Custom workflow setup',
      'Guided onboarding',
      '99.9% uptime support',
    ],
  },
];

const leftFaqs = [
  {
    q: 'How fast can we set up PulseDesk?',
    a: 'You can add your stages and contacts in a few minutes and start tracking leads right away.',
  },
  {
    q: 'Is there a free trial for paid plans?',
    a: 'Yes, paid plans come with a 14-day free trial so you can test the features first.',
  },
  {
    q: 'Can we switch between Monthly and Yearly later?',
    a: 'Yes, you can switch your billing option anytime from the plan settings.',
  },
];

const rightFaqs = [
  {
    q: 'What support is available if we need help?',
    a: 'Email help, setup guides, and priority support are available depending on your plan.',
  },
  {
    q: 'Does the page work on mobile and desktop?',
    a: 'Yes, the layout adjusts cleanly for desktop, tablet, and mobile screens.',
  },
  {
    q: 'What are the main benefits of using PulseDesk?',
    a: 'Better lead tracking, timely reminders, clear reports, and smoother team work.',
  },
];

export function App() {
  const pageRef = useRef(null);
  const [selectedStage, setSelectedStage] = useState(0);
  const [activeFeature, setActiveFeature] = useState(0);
  const [yearlyBilling, setYearlyBilling] = useState(false);
  const [openLeftIdx, setOpenLeftIdx] = useState(0);
  const [openRightIdx, setOpenRightIdx] = useState(-1);
  const [userEmail, setUserEmail] = useState('');
  const [savedEmail, setSavedEmail] = useState('');
  const [cardOffset, setCardOffset] = useState({ x: 0, y: 0 });

  const currentStage = stageTabs[selectedStage];

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;
    const items = root.querySelectorAll('.reveal-box');
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('show'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('show');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleMouseMove = (e) => {
    const box = e.currentTarget.getBoundingClientRect();
    const moveX = ((e.clientX - box.left) / box.width - 0.5) * 14;
    const moveY = ((e.clientY - box.top) / box.height - 0.5) * 14;
    setCardOffset({ x: moveX, y: moveY });
  };

  const handleMouseLeave = () => {
    setCardOffset({ x: 0, y: 0 });
  };

  const handleSignup = (e) => {
    e.preventDefault();
    const clean = userEmail.trim();
    if (!clean) return;
    setSavedEmail(clean);
    setUserEmail('');
  };

  return (
    <div ref={pageRef} className="pd-app">
      {/* Moving Background */}
      <div className="bg-motion-layer" aria-hidden="true">
        <span className="bg-blob blob-one" />
        <span className="bg-blob blob-two" />
        <span className="bg-blob blob-three" />
      </div>
      
      {/* Navbar */}
      <header className="pd-header">
        <div className="pd-wrap pd-nav-row">
          <a href="#home" className="pd-logo">
            PulseDesk<span>.</span>
          </a>

          <nav className="pd-menu">
            <a href="#home">Home</a>
            <a href="#features">Features</a>
            <a href="#solutions">Solutions</a>
            <a href="#pricing">Pricing</a>
            <a href="#faq">FAQ</a>
            <a href="#contact">Contact</a>
          </nav>

          <a href="#contact" className="pd-btn pd-btn-primary pd-btn-sm">
            Get a Demo
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="pd-hero">
        <div className="pd-wrap pd-hero-grid">
          <div className="pd-hero-left reveal-box show">
            <span className="pd-tag">PulseDesk CRM</span>
            <h1>
              Elevate Your Customer Relationships with{' '}
              <span className="pd-accent-word">PulseDesk</span>
            </h1>
            <p className="pd-hero-text">
              Manage customer leads, follow-ups, and team tasks in one clean
              workspace with smooth daily tracking.
            </p>

            <div className="pd-hero-actions">
              <a href="#contact" className="pd-btn pd-btn-primary">
                Get a Demo
              </a>
              <a href="#pricing" className="pd-btn pd-btn-secondary">
                Get Started Free
              </a>
            </div>

            <div className="pd-stage-tabs">
              {stageTabs.map((tab, idx) => (
                <button
                  key={tab.id}
                  type="button"
                  className={selectedStage === idx ? 'tab-btn active' : 'tab-btn'}
                  onClick={() => setSelectedStage(idx)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Layered Overlapping Images & Cards */}
          <div
            className="pd-layer-area reveal-box show"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
          >
            <div
              className="layer-photo-back"
              style={{
                transform: `translate3d(${cardOffset.x * -0.7}px, ${cardOffset.y * -0.7}px, 0) rotate(-2deg)`,
              }}
            >
              <img src={imgHero} alt="Working on laptop with CRM" />
            </div>

            <div
              className="layer-main-card"
              style={{
                transform: `translate3d(${cardOffset.x * 0.4}px, ${cardOffset.y * 0.4}px, 0)`,
              }}
            >
              <div className="card-top-bar">
                <strong>{currentStage.heading}</strong>
                <span>{currentStage.badge}</span>
              </div>
              <p>{currentStage.note}</p>

              <div className="card-stats-grid">
                <div className="stat-box">
                  <small>{currentStage.statOneLabel}</small>
                  <strong>{currentStage.statOneValue}</strong>
                </div>
                <div className="stat-box">
                  <small>{currentStage.statTwoLabel}</small>
                  <strong>{currentStage.statTwoValue}</strong>
                </div>
              </div>

              <div className="bar-group">
                <span style={{ height: '48%' }} />
                <span style={{ height: '72%' }} />
                <span style={{ height: '58%' }} />
                <span style={{ height: '88%' }} />
                <span style={{ height: '75%' }} />
                <span style={{ height: '100%' }} />
              </div>
            </div>

            <div
              className="layer-float-left"
              style={{
                transform: `translate3d(${cardOffset.x * 1.1}px, ${cardOffset.y * 1.1}px, 0)`,
              }}
            >
              <small>Sales Growth</small>
              <strong>+38%</strong>
            </div>

            <div
              className="layer-float-right"
              style={{
                transform: `translate3d(${cardOffset.x * -1.1}px, ${cardOffset.y * 1}px, 0)`,
              }}
            >
              <img src={imgWorkflow} alt="Team laptop sync" />
              <div>
                <strong>Team Active</strong>
                <small>Follow-ups synced</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Features */}
      <section id="features" className="pd-section">
        <div className="pd-wrap">
          <div className="pd-head-flex reveal-box">
            <h2>Core Features of Our CRM Application</h2>
            <p>
              Practical tools built to organize customer relationships, track
              deals, and keep daily team work clear.
            </p>
          </div>

          <div className="pd-three-grid reveal-box">
            {featureList.map((item, idx) => (
              <div
                key={item.title}
                className={
                  activeFeature === idx ? 'pd-dark-card selected' : 'pd-dark-card'
                }
                onMouseEnter={() => setActiveFeature(idx)}
                onClick={() => setActiveFeature(idx)}
              >
                <div className="pd-icon-box">0{idx + 1}</div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
                <a href="#solutions">Learn More ↗</a>
              </div>
            ))}
          </div>

          <div className="pd-dots">
            {featureList.map((item, idx) => (
              <button
                key={item.title}
                type="button"
                aria-label={item.title}
                className={activeFeature === idx ? 'dot active' : 'dot'}
                onClick={() => setActiveFeature(idx)}
              />
            ))}
          </div>

          <div className="pd-brands reveal-box">
            <p>Already Joined 15K+ Teams Using PulseDesk</p>
            <div className="pd-brand-list">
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

      {/* Upgrade Business / Solutions */}
      <section id="solutions" className="pd-section pd-section-alt">
        <div className="pd-wrap pd-two-grid">
          <div className="pd-stack-duo reveal-box">
            <div className="duo-card-back">
              <img src={imgWorkflow} alt="Laptop workflow planning" />
              <p>Track leads, calls, and stage updates without confusion.</p>
            </div>

            <div className="duo-card-front">
              <span>Sales Growth</span>
              <strong>+28%</strong>
              <p>Clear visibility from first inquiry to closing.</p>
            </div>
          </div>

          <div className="pd-side-info reveal-box">
            <h2>Upgrade Your Business with Our CRM Solution</h2>
            <div className="pd-benefit-list">
              {benefitList.map((b, i) => (
                <div key={b.title} className="pd-benefit-row">
                  <span className="pd-step-num">0{i + 1}</span>
                  <div>
                    <h3>{b.title}</h3>
                    <p>{b.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Automation & Reviews */}
      <section className="pd-section">
        <div className="pd-wrap pd-two-grid">
          <div className="pd-side-info reveal-box">
            <h2>Automate tasks to increase efficiency and reduce manual effort</h2>
            <p className="pd-lead-sm">
              Keep your team updated with simple progress tracking and timely
              follow-up reminders.
            </p>
            <ul className="pd-check-list">
              <li>Actionable Insights</li>
              <li>Enhanced Decision-Making</li>
              <li>Improved Efficiency</li>
            </ul>
            <a href="#pricing" className="pd-btn pd-btn-primary">
              Learn More ↗
            </a>
          </div>

          <div className="pd-stats-card reveal-box">
            <img src={imgStats} alt="Team tracking progress" />
            <h3>Team Progress</h3>
            <div className="pd-bars-list">
              {progressItems.map((p) => (
                <div key={p.name} className="pd-prog-row">
                  <div className="pd-prog-top">
                    <span>{p.name}</span>
                    <strong>{p.value}%</strong>
                  </div>
                  <div className="pd-prog-bg">
                    <div
                      className="pd-prog-fill"
                      style={{ width: `${p.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Customer Reviews */}
        <div className="pd-wrap pd-reviews-block">
          <div className="pd-center-title reveal-box">
            <h2>Customer Reviews and Success Stories</h2>
          </div>

          <div className="pd-three-grid reveal-box">
            {reviewList.map((rev) => (
              <div key={rev.name} className="pd-review-box">
                <div className="pd-rev-head">
                  <img src={rev.photo} alt={rev.name} />
                  <div>
                    <strong>{rev.name}</strong>
                    <span>{rev.role}</span>
                  </div>
                </div>
                <p>{rev.text}</p>
                <div className="pd-stars">★★★★★</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="pd-section pd-section-alt">
        <div className="pd-wrap">
          <div className="pd-center-title reveal-box">
            <h2>Transparent pricing plans, find the perfect fit for your needs</h2>

            <div className="pd-billing-row">
              <span className={!yearlyBilling ? 'active' : ''}>Monthly</span>
              <button
                type="button"
                aria-label="Toggle billing cycle"
                className={yearlyBilling ? 'toggle-btn on' : 'toggle-btn'}
                onClick={() => setYearlyBilling((prev) => !prev)}
              >
                <span className="toggle-dot" />
              </button>
              <span className={yearlyBilling ? 'active' : ''}>
                Yearly <em>Save 20%</em>
              </span>
            </div>
          </div>

          <div className="pd-three-grid reveal-box">
            {pricingPlans.map((plan) => {
              const price = yearlyBilling ? plan.yearly : plan.monthly;
              return (
                <div
                  key={plan.name}
                  className={plan.popular ? 'pd-price-box popular' : 'pd-price-box'}
                >
                  {plan.popular && (
                    <span className="pd-ribbon">Most Popular</span>
                  )}
                  <h3>{plan.name}</h3>
                  <p className="pd-plan-note">{plan.desc}</p>
                  <div className="pd-price-num">
                    <strong>${price}</strong>
                    <span>/monthly</span>
                  </div>
                  <ul>
                    {plan.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                  <a
                    href="#contact"
                    className={
                      plan.popular
                        ? 'pd-btn pd-btn-white pd-btn-full'
                        : 'pd-btn pd-btn-secondary pd-btn-full'
                    }
                  >
                    Choose Plan
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="pd-section">
        <div className="pd-wrap">
          <div className="pd-center-title reveal-box">
            <h2>Answers to Your Frequently Asked Questions</h2>
          </div>

          <div className="pd-faq-grid reveal-box">
            <div className="pd-faq-col">
              {leftFaqs.map((item, idx) => {
                const isOpen = openLeftIdx === idx;
                return (
                  <div key={item.q} className="pd-faq-item">
                    <button
                      type="button"
                      className="pd-faq-q"
                      onClick={() => setOpenLeftIdx(isOpen ? -1 : idx)}
                    >
                      <span>{item.q}</span>
                      <strong>{isOpen ? '−' : '+'}</strong>
                    </button>
                    {isOpen && <p className="pd-faq-a">{item.a}</p>}
                  </div>
                );
              })}
            </div>

            <div className="pd-faq-col">
              {rightFaqs.map((item, idx) => {
                const isOpen = openRightIdx === idx;
                return (
                  <div key={item.q} className="pd-faq-item">
                    <button
                      type="button"
                      className="pd-faq-q"
                      onClick={() => setOpenRightIdx(isOpen ? -1 : idx)}
                    >
                      <span>{item.q}</span>
                      <strong>{isOpen ? '−' : '+'}</strong>
                    </button>
                    {isOpen && <p className="pd-faq-a">{item.a}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="pd-section pd-no-top">
        <div className="pd-wrap">
          <div className="pd-cta-box reveal-box">
            <h2>Ready to enhance your sales &amp; customer satisfaction?</h2>

            <form className="pd-cta-form" onSubmit={handleSignup}>
              <input
                type="email"
                required
                placeholder="Enter Your Email Address"
                value={userEmail}
                onChange={(e) => setUserEmail(e.target.value)}
              />
              <button type="submit" className="pd-btn pd-btn-primary">
                Sign Up Free
              </button>
            </form>

            {savedEmail ? (
              <p className="pd-saved-msg">
                Demo request saved for <strong>{savedEmail}</strong>
              </p>
            ) : (
              <div className="pd-cta-meta">
                <span>✓ No credit card needed</span>
                <span>✓ Free 14-day trial</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="pd-footer">
        <div className="pd-wrap pd-footer-grid">
          <div>
            <a href="#home" className="pd-logo">
              PulseDesk<span>.</span>
            </a>
            <p className="pd-footer-text">
              PulseDesk helps teams organize leads, follow-ups, and client
              workflows in one place.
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
              <li>10 am - 10 pm, Everyday</li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;