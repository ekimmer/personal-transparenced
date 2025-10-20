import { useState } from "react";
import LandingGraphic from "../../components/LandingGraphic";

export default function PublicLanding() {
  const [persona, setPersona] = useState('solo');
  const [heroVersion, setHeroVersion] = useState('A');
  const [activeTab, setActiveTab] = useState('sessions');
  const [expandedFaq, setExpandedFaq] = useState(null);

  const soloBullets = [
    "One place for scheduling, payments, session notes, and parent updates.",
    "AI HealthCards after each session so you know what to do next.",
    "Referral & review prompts baked in to grow without \"selling.\""
  ];

  const companyBullets = [
    "Live session visibility with risk alerts and continuity checks.",
    "Coach tutors with bite-size micro-training inside workflows.",
    "Retain families longer; systematize referrals and pricing power."
  ];

  const heroHeadlines = {
    A: "Tutoring, made visible: clearer sessions, happier parents, healthier margins",
    B: "See every session. Prove progress. Grow profit."
  };

  const faqs = [
    {
      question: "Is this for independent tutors or companies?",
      answer: "Both! We have tailored workflows for solo tutors (Indie plan) and tutoring companies (SMB plan). Start where you are and upgrade when you're ready to grow."
    },
    {
      question: "Do I need to switch video platforms?",
      answer: "No. TransparencEd works with our built-in session rooms or you can connect your existing Zoom account."
    },
    {
      question: "Can I start solo and add tutors later?",
      answer: "Absolutely! Start with the Indie plan as a solo tutor, then upgrade to SMB anytime you're ready to bring on additional tutors."
    },
    {
      question: "How fast until I see value?",
      answer: "Immediately. Your first session generates your first HealthCard with actionable insights the same day."
    },
    {
      question: "What about data privacy?",
      answer: "We take privacy seriously. See our Security & Privacy page for details on FERPA-aligned workflows, role-based permissions, and data protection."
    }
  ];

  return (
    <>
      <style>{`
        html {
          scroll-behavior: smooth;
        }
      `}</style>
      <div className="font-sans min-h-screen select-none">
        {/* Landing Graphic */}
        <LandingGraphic />
        
        {/* 1) Hero Section */}
      <section className="py-20 px-6" style={{ background: 'var(--theme-hero-background)' }}>
        <div className="max-w-5xl mx-auto text-center">
          {/* A/B Test Toggle */}
          <div className="mb-4 flex justify-end gap-2">
            <button
              onClick={() => setHeroVersion('A')}
              className={`px-3 py-1 text-xs rounded ${heroVersion === 'A' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
            >
              A
            </button>
            <button
              onClick={() => setHeroVersion('B')}
              className={`px-3 py-1 text-xs rounded ${heroVersion === 'B' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
            >
              B
            </button>
          </div>

          {/* Primary Headline */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6" style={{ color: 'var(--theme-text-primary)' }}>
            {heroHeadlines[heroVersion]}
          </h1>

          {/* Subhead */}
          <p className="text-lg md:text-xl mb-8 max-w-3xl mx-auto" style={{ color: 'var(--theme-text-primary)' }}>
            TransparencEd makes progress transparent for tutors, parents, students, and admins—using AI HealthCards and smart, in-the-moment nudges that boost retention, referrals, and results.
          </p>

          {/* Personalization Toggle */}
          <div className="mb-8 flex justify-center">
            <div className="rounded-lg p-1 inline-flex" style={{ backgroundColor: 'rgba(255, 255, 255, 0.2)' }}>
              <button
                onClick={() => setPersona('solo')}
                className="px-6 py-3 rounded-md font-medium transition"
                style={{
                  backgroundColor: persona === 'solo' ? 'rgba(255, 255, 255, 0.95)' : 'transparent',
                  color: persona === 'solo' ? 'var(--theme-primary)' : 'var(--theme-text-primary)',
                  boxShadow: persona === 'solo' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none'
                }}
              >
                I'm a Solo Tutor
              </button>
              <button
                onClick={() => setPersona('company')}
                className="px-6 py-3 rounded-md font-medium transition"
                style={{
                  backgroundColor: persona === 'company' ? 'rgba(255, 255, 255, 0.95)' : 'transparent',
                  color: persona === 'company' ? 'var(--theme-primary)' : 'var(--theme-text-primary)',
                  boxShadow: persona === 'company' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none'
                }}
              >
                I run a Tutoring Company
              </button>
            </div>
          </div>

          {/* Dynamic Bullets */}
          <ul className="mb-12 max-w-2xl mx-auto text-left space-y-4">
            {(persona === 'solo' ? soloBullets : companyBullets).map((bullet, index) => (
              <li key={index} className="flex items-start gap-3 text-lg" style={{ color: 'var(--theme-text-primary)' }}>
                <span className="mt-1" style={{ color: 'var(--theme-accent)' }}>✓</span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          {/* Primary CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <a 
              href="#lead-magnet" 
              className="px-8 py-4 rounded-lg font-semibold transition hover:opacity-90"
              style={{ backgroundColor: 'var(--theme-primary)', color: 'white' }}
            >
              Get the free Tutoring Consultant Kit
            </a>
            <a 
              href="#contact" 
              className="px-8 py-4 rounded-lg font-semibold border-2 transition hover:opacity-80"
              style={{ borderColor: 'var(--theme-primary)', color: 'var(--theme-primary)' }}
            >
              Book a live demo
            </a>
          </div>

          {/* Trust Row */}
          <div className="flex flex-wrap justify-center gap-6 text-sm mb-6" style={{ color: 'var(--theme-text-primary)' }}>
            <span>Privacy-first</span>
            <span>•</span>
            <span>FERPA-aligned workflows</span>
            <span>•</span>
            <span>Role-based access</span>
            <span>•</span>
            <span>Audit trails</span>
          </div>

          {/* Social Proof */}
          <p className="text-sm" style={{ color: 'var(--theme-text-primary)' }}>
            Early pilot partners across independent tutors & SMB firms.
          </p>

          {/* Hero Visual */}
          <div className="mt-16 p-12 rounded-xl border-2" style={{ backgroundColor: 'var(--theme-surface)', borderColor: 'var(--theme-border)' }}>
            <div className="text-center">
              <div className="text-4xl mb-4">🎥</div>
              <p style={{ color: 'var(--theme-text-dark)' }}>
                Product montage: Session → HealthCard → "Send update to parent" → "Coach tutor" → retention tick-up
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2) The Problem Section */}
      <section className="py-20 px-6" style={{ backgroundColor: 'var(--theme-section-background)' }}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16" style={{ color: 'var(--theme-primary)' }}>
            Tutoring is powerful—but the process is a black box.
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {[
              { stakeholder: "Student", problem: "Sessions feel repetitive → unclear progress.", icon: "🎓" },
              { stakeholder: "Parent", problem: "Paying without visibility → anxiety and churn.", icon: "👨‍👩‍👧‍👦" },
              { stakeholder: "Tutor", problem: "Sparse feedback → hard to improve or grow.", icon: "👨‍🏫" },
              { stakeholder: "Admin", problem: "No session-level signal → blind spots on risk, quality, ROI.", icon: "🏢" }
            ].map((item, index) => (
              <div key={index} className="text-center p-6 rounded-lg" style={{ backgroundColor: 'var(--theme-surface)', border: '1px solid var(--theme-border)' }}>
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-semibold mb-3" style={{ color: 'var(--theme-primary)' }}>
                  {item.stakeholder}
                </h3>
                <p style={{ color: 'var(--theme-text-dark)' }}>{item.problem}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <a href="#how-it-works" className="text-lg font-medium hover:underline" style={{ color: 'var(--theme-primary)' }}>
              See how HealthCards fix this ↓
            </a>
          </div>
        </div>
      </section>

      {/* 3) How it Works Section */}
      <section className="py-20 px-6" id="how-it-works" style={{ background: 'var(--theme-hero-background)' }}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16" style={{ color: 'var(--theme-text-primary)' }}>
            How it Works
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {[
              {
                step: "Capture",
                description: "Host or connect your sessions (native room or Zoom). Sessions auto-summarize with highlights, goals, and next steps.",
                icon: "📹"
              },
              {
                step: "Diagnose (TIE)",
                description: "AI creates a HealthCard per session: engagement, alignment, continuity risk, parent involvement, operational health.",
                icon: "🔍"
              },
              {
                step: "Act (TSS)",
                description: "One-click actions: coach tutors in-flow, send parent updates, trigger retention nudges, request reviews/referrals.",
                icon: "⚡"
              },
              {
                step: "Measure",
                description: "Dashboards tie actions to outcomes—rebooking, retention, referrals, and student milestones.",
                icon: "📊"
              }
            ].map((feature, index) => (
              <div key={index} className="text-center p-6 rounded-lg" style={{ backgroundColor: 'var(--theme-surface)', border: '1px solid var(--theme-border)' }}>
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-3" style={{ color: 'var(--theme-primary)' }}>
                  {feature.step}
                </h3>
                <p style={{ color: 'var(--theme-text-dark)' }}>{feature.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <a 
              href="#pricing"
              className="px-6 py-3 rounded-lg font-semibold inline-block transition hover:opacity-90"
              style={{ backgroundColor: 'var(--theme-primary)', color: 'white' }}
            >
              {persona === 'solo' ? 'Try the Indie plan flow' : 'See admin dashboard'}
            </a>
          </div>
        </div>
      </section>

      {/* 4) Product Tour */}
      <section className="py-20 px-6" style={{ backgroundColor: 'var(--theme-section-background)' }}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-8" style={{ color: 'var(--theme-primary)' }}>
            A simple system that runs the business while you teach.
          </h2>
          
          {/* Tabs */}
          <div className="flex justify-center gap-4 mb-8">
            {['sessions', 'health', 'people'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className="px-6 py-3 rounded-lg font-medium transition capitalize shadow-sm"
                style={{
                  backgroundColor: activeTab === tab ? 'var(--theme-primary)' : 'var(--theme-surface)',
                  color: activeTab === tab ? 'white' : 'var(--theme-text-dark)',
                  border: `1px solid ${activeTab === tab ? 'var(--theme-primary)' : 'var(--theme-border)'}`
                }}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="max-w-3xl mx-auto p-8 rounded-lg" style={{ backgroundColor: 'var(--theme-surface)', border: '1px solid var(--theme-border)' }}>
            {activeTab === 'sessions' && (
              <ul className="space-y-4" style={{ color: 'var(--theme-text-dark)' }}>
                <li className="flex items-start gap-3"><span style={{ color: 'var(--theme-primary)' }}>✓</span> Auto summaries & highlights after each session</li>
                <li className="flex items-start gap-3"><span style={{ color: 'var(--theme-primary)' }}>✓</span> Continuity checks & next-session prompts</li>
                <li className="flex items-start gap-3"><span style={{ color: 'var(--theme-primary)' }}>✓</span> Template library: goals, lesson plans, parent notes</li>
              </ul>
            )}
            {activeTab === 'health' && (
              <ul className="space-y-4" style={{ color: 'var(--theme-text-dark)' }}>
                <li className="flex items-start gap-3"><span style={{ color: 'var(--theme-primary)' }}>✓</span> HealthCards with confidence scores</li>
                <li className="flex items-start gap-3"><span style={{ color: 'var(--theme-primary)' }}>✓</span> Risk radar (churn signals, stalled progress)</li>
                <li className="flex items-start gap-3"><span style={{ color: 'var(--theme-primary)' }}>✓</span> Smart nudges: retention, referrals, pricing power</li>
              </ul>
            )}
            {activeTab === 'people' && (
              <ul className="space-y-4" style={{ color: 'var(--theme-text-dark)' }}>
                <li className="flex items-start gap-3"><span style={{ color: 'var(--theme-primary)' }}>✓</span> Parent portal with clear, timely updates</li>
                <li className="flex items-start gap-3"><span style={{ color: 'var(--theme-primary)' }}>✓</span> Tutor coaching: micro-training at the right moment</li>
                <li className="flex items-start gap-3"><span style={{ color: 'var(--theme-primary)' }}>✓</span> Admin views: pipeline, utilization, outcomes</li>
              </ul>
            )}
          </div>

          <p className="text-center mt-6 text-sm" style={{ color: 'var(--theme-text-light)' }}>
            2-min video: HealthCard → action → outcome
          </p>
        </div>
      </section>

      {/* 5) Tailored Value */}
      <section className="py-20 px-6" style={{ background: 'var(--theme-hero-background)' }}>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
          {/* Solo Tutors Panel */}
          <div className="p-8 rounded-lg" style={{ backgroundColor: 'var(--theme-surface)', border: '2px solid var(--theme-border)' }}>
            <h3 className="text-2xl font-bold mb-4" style={{ color: 'var(--theme-primary)' }}>
              Look pro. Earn more. Stay solo—or grow.
            </h3>
            <ul className="space-y-3 mb-6" style={{ color: 'var(--theme-text-dark)' }}>
              <li className="flex items-start gap-3"><span style={{ color: 'var(--theme-primary)' }}>✓</span> Automate admin (scheduling, payments, updates)</li>
              <li className="flex items-start gap-3"><span style={{ color: 'var(--theme-primary)' }}>✓</span> Win trust with parent-friendly progress views</li>
              <li className="flex items-start gap-3"><span style={{ color: 'var(--theme-primary)' }}>✓</span> Built-in referral engine (reviews, testimonials, offers)</li>
            </ul>
            <div className="p-4 mb-6 rounded" style={{ backgroundColor: 'var(--theme-section-background)' }}>
              <p className="text-sm" style={{ color: 'var(--theme-text-dark)' }}>
                <strong>Mini-ROI:</strong> +1 retained family and +1 referral per month can 2–3× your take-home.
              </p>
            </div>
            <a href="#lead-magnet" className="px-6 py-3 rounded-lg font-semibold inline-block transition hover:opacity-90" style={{ backgroundColor: 'var(--theme-primary)', color: 'white' }}>
              Start with the free Consultant Kit
            </a>
            <p className="text-xs mt-4" style={{ color: 'var(--theme-text-light)' }}>
              Indie plan is for solo tutors only. Add tutors anytime by upgrading to SMB.
            </p>
          </div>

          {/* Tutoring Companies Panel */}
          <div className="p-8 rounded-lg" style={{ backgroundColor: 'var(--theme-surface)', border: '2px solid var(--theme-border)' }}>
            <h3 className="text-2xl font-bold mb-4" style={{ color: 'var(--theme-primary)' }}>
              Visibility and velocity for growing firms.
            </h3>
            <ul className="space-y-3 mb-6" style={{ color: 'var(--theme-text-dark)' }}>
              <li className="flex items-start gap-3"><span style={{ color: 'var(--theme-primary)' }}>✓</span> Session-level signal across all tutors & branches</li>
              <li className="flex items-start gap-3"><span style={{ color: 'var(--theme-primary)' }}>✓</span> Coach consistency with in-workflow micro-training</li>
              <li className="flex items-start gap-3"><span style={{ color: 'var(--theme-primary)' }}>✓</span> Increase retention and pricing with proof your market understands</li>
            </ul>
            <div className="p-4 mb-6 rounded" style={{ backgroundColor: 'var(--theme-section-background)' }}>
              <p className="text-sm" style={{ color: 'var(--theme-text-dark)' }}>
                <strong>Example:</strong> 5 tutors × 5 students each → +2 retained families, +1 referral/month, admin time saved → &lt;30-day payback
              </p>
            </div>
            <a href="#contact" className="px-6 py-3 rounded-lg font-semibold inline-block transition hover:opacity-90" style={{ backgroundColor: 'var(--theme-primary)', color: 'white' }}>
              Book a demo
            </a>
          </div>
        </div>
      </section>

      {/* 6) Proof */}
      <section className="py-20 px-6" style={{ backgroundColor: 'var(--theme-section-background)' }}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16" style={{ color: 'var(--theme-primary)' }}>
            Progress you can see. Results you can feel.
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div className="p-6 rounded-lg text-center" style={{ backgroundColor: 'var(--theme-surface)', border: '1px solid var(--theme-border)' }}>
              <p className="text-4xl font-bold mb-2" style={{ color: 'var(--theme-primary)' }}>+25%</p>
              <p style={{ color: 'var(--theme-text-dark)' }}>Retention increase</p>
            </div>
            <div className="p-6 rounded-lg text-center" style={{ backgroundColor: 'var(--theme-surface)', border: '1px solid var(--theme-border)' }}>
              <p className="text-4xl font-bold mb-2" style={{ color: 'var(--theme-primary)' }}>3x</p>
              <p style={{ color: 'var(--theme-text-dark)' }}>Referral rate</p>
            </div>
            <div className="p-6 rounded-lg text-center" style={{ backgroundColor: 'var(--theme-surface)', border: '1px solid var(--theme-border)' }}>
              <p className="text-4xl font-bold mb-2" style={{ color: 'var(--theme-primary)' }}>-5 hrs</p>
              <p style={{ color: 'var(--theme-text-dark)' }}>Admin time saved/week</p>
            </div>
          </div>

          <div className="text-center">
            <a href="#" className="text-lg font-medium hover:underline" style={{ color: 'var(--theme-primary)' }}>
              Read case studies
            </a>
          </div>
        </div>
      </section>

      {/* 7) Pricing */}
      <section className="py-20 px-6" id="pricing" style={{ background: 'var(--theme-hero-background)' }}>
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16" style={{ color: 'var(--theme-text-primary)' }}>
            Start free, grow when you're ready.
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Indie Plan */}
            <div className="p-8 rounded-lg" style={{ backgroundColor: 'var(--theme-surface)', border: '2px solid var(--theme-border)' }}>
              <h3 className="text-2xl font-bold mb-2" style={{ color: 'var(--theme-primary)' }}>Indie (Solo)</h3>
              <p className="mb-6" style={{ color: 'var(--theme-text-dark)' }}>Essentials to operate like a pro.</p>
              <ul className="space-y-2 mb-6 text-sm" style={{ color: 'var(--theme-text-dark)' }}>
                <li className="flex items-start gap-2"><span style={{ color: 'var(--theme-primary)' }}>✓</span> 1 tutor seat</li>
                <li className="flex items-start gap-2"><span style={{ color: 'var(--theme-primary)' }}>✓</span> Sessions & summaries</li>
                <li className="flex items-start gap-2"><span style={{ color: 'var(--theme-primary)' }}>✓</span> Parent updates</li>
                <li className="flex items-start gap-2"><span style={{ color: 'var(--theme-primary)' }}>✓</span> Referral tools</li>
              </ul>
              <a href="#lead-magnet" className="block w-full text-center px-6 py-3 rounded-lg font-semibold transition hover:opacity-90" style={{ backgroundColor: 'var(--theme-primary)', color: 'white' }}>
                Get the free Kit →
              </a>
            </div>

            {/* SMB Plan */}
            <div className="p-8 rounded-lg" style={{ backgroundColor: 'var(--theme-surface)', border: '2px solid var(--theme-border)' }}>
              <h3 className="text-2xl font-bold mb-2" style={{ color: 'var(--theme-primary)' }}>SMB (Team)</h3>
              <p className="mb-6" style={{ color: 'var(--theme-text-dark)' }}>Visibility, coaching, and growth for teams.</p>
              <ul className="space-y-2 mb-6 text-sm" style={{ color: 'var(--theme-text-dark)' }}>
                <li className="flex items-start gap-2"><span style={{ color: 'var(--theme-primary)' }}>✓</span> Multi-tutor</li>
                <li className="flex items-start gap-2"><span style={{ color: 'var(--theme-primary)' }}>✓</span> Health dashboards</li>
                <li className="flex items-start gap-2"><span style={{ color: 'var(--theme-primary)' }}>✓</span> TSS actions</li>
                <li className="flex items-start gap-2"><span style={{ color: 'var(--theme-primary)' }}>✓</span> Admin tools</li>
              </ul>
              <a href="#contact" className="block w-full text-center px-6 py-3 rounded-lg font-semibold transition hover:opacity-90" style={{ backgroundColor: 'var(--theme-primary)', color: 'white' }}>
                Book a demo
              </a>
            </div>
          </div>

          <p className="text-center mt-8 text-sm" style={{ color: 'var(--theme-text-primary)' }}>
            <a href="#" className="hover:underline font-medium" style={{ color: 'var(--theme-text-primary)', textDecoration: 'underline' }}>See full pricing</a> • Indie = strictly solo; upgrade path to SMB available anytime
          </p>
        </div>
      </section>

      {/* 8) Lead Magnet */}
      <section className="py-20 px-6" id="lead-magnet" style={{ backgroundColor: 'var(--theme-section-background)' }}>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4" style={{ color: 'var(--theme-primary)' }}>
            Free: The Tutoring Consultant Kit
          </h2>
          <p className="text-center mb-12 text-lg" style={{ color: 'var(--theme-text-dark)' }}>
            Six years distilled into a clean, simple playbook: niche selection, LLC, pricing, scripts, lead gen, referrals, sales, hiring, and scaling—from solo to multi-tutor.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="text-center">
              <div className="text-4xl mb-3">🎥</div>
              <h3 className="font-semibold mb-2" style={{ color: 'var(--theme-primary)' }}>8 short modules</h3>
              <p className="text-sm" style={{ color: 'var(--theme-text-dark)' }}>5–12 min each</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-3">📦</div>
              <h3 className="font-semibold mb-2" style={{ color: 'var(--theme-primary)' }}>Download pack</h3>
              <p className="text-sm" style={{ color: 'var(--theme-text-dark)' }}>Contracts, scripts, calculators</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-3">✅</div>
              <h3 className="font-semibold mb-2" style={{ color: 'var(--theme-primary)' }}>Interactive checklists</h3>
              <p className="text-sm" style={{ color: 'var(--theme-text-dark)' }}>Know exactly what to do next</p>
            </div>
          </div>

          {/* Lead Form */}
          <form className="max-w-md mx-auto p-8 rounded-lg" style={{ backgroundColor: 'var(--theme-surface)', border: '1px solid var(--theme-border)' }}>
            <input 
              type="text" 
              placeholder="Name" 
              className="w-full p-3 mb-4 rounded border"
              style={{ borderColor: 'var(--theme-border)', color: 'var(--theme-text-dark)' }}
            />
            <input 
              type="email" 
              placeholder="Email" 
              className="w-full p-3 mb-4 rounded border"
              style={{ borderColor: 'var(--theme-border)', color: 'var(--theme-text-dark)' }}
            />
            <select className="w-full p-3 mb-4 rounded border" style={{ borderColor: 'var(--theme-border)', color: 'var(--theme-text-dark)' }}>
              <option>I'm a solo tutor</option>
              <option>I run a tutoring company</option>
            </select>
            <button 
              type="submit" 
              className="w-full px-6 py-3 rounded-lg font-semibold transition hover:opacity-90"
              style={{ backgroundColor: 'var(--theme-primary)', color: 'white' }}
            >
              Get the Kit
            </button>
            <p className="text-xs text-center mt-4" style={{ color: 'var(--theme-text-light)' }}>
              We'll also send practical tips. No spam. Unsubscribe anytime.
            </p>
          </form>
        </div>
      </section>

      {/* 9) Security & Privacy */}
      <section className="py-20 px-6" style={{ background: 'var(--theme-hero-background)' }}>
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-8" style={{ color: 'var(--theme-text-primary)' }}>
            Built for trust.
          </h2>
          <ul className="grid md:grid-cols-2 gap-4 mb-8 text-left" style={{ color: 'var(--theme-text-primary)' }}>
            <li className="flex items-start gap-3"><span style={{ color: 'var(--theme-accent)' }}>✓</span> FERPA-aligned workflows</li>
            <li className="flex items-start gap-3"><span style={{ color: 'var(--theme-accent)' }}>✓</span> Role-based permissions</li>
            <li className="flex items-start gap-3"><span style={{ color: 'var(--theme-accent)' }}>✓</span> Audit logs</li>
            <li className="flex items-start gap-3"><span style={{ color: 'var(--theme-accent)' }}>✓</span> Parental access controls</li>
            <li className="flex items-start gap-3"><span style={{ color: 'var(--theme-accent)' }}>✓</span> Export/retention policies</li>
          </ul>
          <a href="#" className="text-lg font-medium hover:underline" style={{ color: 'var(--theme-text-primary)' }}>
            Read our Security & Privacy
          </a>
        </div>
      </section>

      {/* 10) FAQ */}
      <section className="py-20 px-6" style={{ backgroundColor: 'var(--theme-section-background)' }}>
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12" style={{ color: 'var(--theme-primary)' }}>
            FAQ
          </h2>
          
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="rounded-lg overflow-hidden" style={{ backgroundColor: 'var(--theme-surface)', border: '1px solid var(--theme-border)' }}>
                <button
                  onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
                  className="w-full p-4 text-left flex justify-between items-center"
                >
                  <span className="font-semibold" style={{ color: 'var(--theme-primary)' }}>{faq.question}</span>
                  <span style={{ color: 'var(--theme-primary)' }}>{expandedFaq === index ? '−' : '+'}</span>
                </button>
                {expandedFaq === index && (
                  <div className="px-4 pb-4" style={{ color: 'var(--theme-text-dark)' }}>
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11) Final CTA */}
      <section className="py-20 px-6 text-center" id="contact" style={{ background: 'var(--theme-hero-background)' }}>
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-8" style={{ color: 'var(--theme-text-primary)' }}>
            Ready to Make Every Tutoring Session Count?
          </h2>
          <p className="text-xl mb-8" style={{ color: 'var(--theme-text-primary)' }}>
            Start tracking student outcomes and tutor performance effortlessly.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:info@transparenced.com"
              className="px-8 py-4 rounded-lg font-semibold transition hover:opacity-90"
              style={{ backgroundColor: 'white', color: 'var(--theme-primary)' }}
            >
              Request a Demo
            </a>
            <a
              href="#lead-magnet"
              className="px-8 py-4 rounded-lg font-semibold border-2 transition hover:opacity-80"
              style={{ borderColor: 'white', color: 'white', backgroundColor: 'transparent' }}
            >
              Get the Free Kit
            </a>
          </div>
        </div>
      </section>
    </div>
    </>
  );
}

