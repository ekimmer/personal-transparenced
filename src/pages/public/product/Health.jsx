import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Health() {
  const [isVisible, setIsVisible] = useState({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(prev => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('[data-animate]');
    elements.forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="font-sans min-h-screen select-none">
      {/* Hero Section */}
      <section 
        className="min-h-screen flex flex-col items-center justify-center relative pt-20"
        style={{ background: 'var(--theme-hero-background)' }}
      >
        <div className="text-center px-6 max-w-4xl mx-auto">
          <h1 
            data-animate
            id="hero-title"
            className={`text-5xl md:text-7xl font-bold mb-6 transition-all duration-1000 ${
              isVisible['hero-title'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ color: 'var(--theme-text-primary)' }}
          >
            Student <span style={{ color: 'var(--theme-accent)' }}>Health</span>
          </h1>
          
          <h2 
            data-animate
            id="hero-subtitle"
            className={`text-2xl md:text-3xl font-semibold mb-8 transition-all duration-1000 ${
              isVisible['hero-subtitle'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ color: 'var(--theme-text-secondary)' }}
          >
            HealthCards, Alerts, Risk & Recommendations
          </h2>
          
          <p 
            data-animate
            id="hero-description"
            className={`text-lg md:text-xl mb-12 max-w-2xl mx-auto transition-all duration-1000 ${
              isVisible['hero-description'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ color: 'var(--theme-text-secondary)' }}
          >
            Catch at-risk students before they fall behind. Our Tutor Support Suite uses real-time data to identify problems and recommend interventions.
          </p>
        </div>
      </section>

      {/* HealthCard Feature */}
      <section 
        className="py-20"
        style={{ backgroundColor: 'var(--theme-section-background)' }}
      >
        <div className="max-w-6xl mx-auto px-6">
          <h2 
            data-animate
            id="healthcard-title"
            className={`text-4xl md:text-5xl font-bold text-center mb-16 transition-all duration-1000 ${
              isVisible['healthcard-title'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ color: 'var(--theme-primary)' }}
          >
            Introducing HealthCards
          </h2>
          
          <div
            data-animate
            id="healthcard-demo"
            className={`p-10 rounded-lg transition-all duration-1000 ${
              isVisible['healthcard-demo'] ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`}
            style={{ 
              backgroundColor: 'var(--theme-surface)',
              border: '3px solid var(--theme-accent)'
            }}
          >
            <div className="flex items-center mb-6">
              <div className="text-6xl mr-6">🏥</div>
              <div>
                <h3 className="text-3xl font-bold" style={{ color: 'var(--theme-primary)' }}>
                  Every Student Gets a HealthCard
                </h3>
                <p className="text-gray-600 text-lg mt-2">
                  Real-time health status based on engagement, attendance, and performance
                </p>
              </div>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6 mt-8">
              <div className="p-6 rounded-lg bg-green-50 border-2 border-green-500">
                <div className="text-4xl mb-3">💚</div>
                <h4 className="text-xl font-semibold text-green-800 mb-2">Healthy</h4>
                <p className="text-green-700">Engaged, on-track, meeting goals</p>
              </div>
              <div className="p-6 rounded-lg bg-yellow-50 border-2 border-yellow-500">
                <div className="text-4xl mb-3">💛</div>
                <h4 className="text-xl font-semibold text-yellow-800 mb-2">At Risk</h4>
                <p className="text-yellow-700">Showing warning signs, needs attention</p>
              </div>
              <div className="p-6 rounded-lg bg-red-50 border-2 border-red-500">
                <div className="text-4xl mb-3">❤️</div>
                <h4 className="text-xl font-semibold text-red-800 mb-2">Critical</h4>
                <p className="text-red-700">Requires immediate intervention</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section 
        className="py-20"
        style={{ backgroundColor: 'var(--theme-hero-background)' }}
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Automated Alerts",
                description: "Get notified instantly when a student's health status changes or they need attention.",
                icon: "🚨"
              },
              {
                title: "Risk Assessment",
                description: "AI-powered analysis identifies patterns and predicts which students need help.",
                icon: "📊"
              },
              {
                title: "Action Recommendations",
                description: "Get specific, actionable recommendations for how to help each at-risk student.",
                icon: "💡"
              }
            ].map((feature, index) => (
              <div
                key={index}
                data-animate
                id={`feature-${index}`}
                className={`p-8 rounded-lg transition-all duration-1000 hover:scale-105 ${
                  isVisible[`feature-${index}`] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ 
                  backgroundColor: 'var(--theme-surface)',
                  border: '2px solid var(--theme-accent)'
                }}
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 
                  className="text-2xl font-semibold mb-4"
                  style={{ color: 'var(--theme-accent)' }}
                >
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-lg">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section 
        className="py-20"
        style={{ backgroundColor: 'var(--theme-section-background)' }}
      >
        <div className="max-w-4xl mx-auto px-6">
          <h2 
            data-animate
            id="benefits-title"
            className={`text-4xl md:text-5xl font-bold text-center mb-12 transition-all duration-1000 ${
              isVisible['benefits-title'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ color: 'var(--theme-primary)' }}
          >
            Proactive Care, Better Outcomes
          </h2>
          
          <div className="space-y-8">
            {[
              "Catch struggling students before they disengage",
              "Reduce dropout rates with early intervention",
              "Show parents you're monitoring their child's progress closely",
              "Give tutors clear guidance on who needs extra support"
            ].map((benefit, index) => (
              <div
                key={index}
                data-animate
                id={`benefit-${index}`}
                className={`flex items-start transition-all duration-1000 ${
                  isVisible[`benefit-${index}`] ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
                }`}
              >
                <span className="text-3xl mr-4" style={{ color: 'var(--theme-accent)' }}>✓</span>
                <p className="text-xl text-gray-700">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section 
        className="py-20 text-center"
        style={{ backgroundColor: 'var(--theme-hero-background)' }}
      >
        <div className="max-w-4xl mx-auto px-6">
          <h2 
            data-animate
            id="cta-title"
            className={`text-4xl md:text-5xl font-bold mb-8 transition-all duration-1000 ${
              isVisible['cta-title'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ color: 'var(--theme-text-primary)' }}
          >
            Start Monitoring Student Health Today
          </h2>
          
          <Link
            to="/signup"
            data-animate
            id="cta-button"
            className={`inline-block px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105 ${
              isVisible['cta-button'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ 
              backgroundColor: 'var(--theme-primary)', 
              color: 'var(--theme-text-primary)' 
            }}
          >
            Get Started
          </Link>
        </div>
      </section>
    </div>
  );
}
