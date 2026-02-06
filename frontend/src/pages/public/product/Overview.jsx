import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Overview() {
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
            The Tutoring <span style={{ color: 'var(--theme-accent)' }}>OS</span>
          </h1>
          
          <h2 
            data-animate
            id="hero-subtitle"
            className={`text-2xl md:text-3xl font-semibold mb-8 transition-all duration-1000 ${
              isVisible['hero-subtitle'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ color: 'var(--theme-text-secondary)' }}
          >
            TIE + TSS = Complete Tutoring Management
          </h2>
          
          <p 
            data-animate
            id="hero-description"
            className={`text-lg md:text-xl mb-12 max-w-2xl mx-auto transition-all duration-1000 ${
              isVisible['hero-description'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ color: 'var(--theme-text-secondary)' }}
          >
            TransparencEd combines the Tutor Insight Engine (TIE) and Tutor Support Suite (TSS) to create an all-in-one operating system for tutoring businesses.
          </p>
          
          <div 
            data-animate
            id="hero-buttons"
            className={`flex flex-col sm:flex-row gap-4 justify-center transition-all duration-1000 ${
              isVisible['hero-buttons'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <Link 
              to="/signup" 
              className="px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105"
              style={{ 
                backgroundColor: 'var(--theme-primary)', 
                color: 'var(--theme-text-primary)' 
              }}
            >
              Get Started
            </Link>
            <Link 
              to="/product/pricing" 
              className="px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105 border-2"
              style={{ 
                backgroundColor: 'transparent',
                borderColor: 'var(--theme-text-primary)',
                color: 'var(--theme-text-primary)' 
              }}
            >
              View Pricing
            </Link>
          </div>
        </div>
      </section>

      {/* Product Components */}
      <section 
        className="py-20"
        style={{ backgroundColor: 'var(--theme-section-background)' }}
      >
        <div className="max-w-6xl mx-auto px-6">
          <h2 
            data-animate
            id="components-title"
            className={`text-4xl md:text-5xl font-bold text-center mb-16 transition-all duration-1000 ${
              isVisible['components-title'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ color: 'var(--theme-primary)' }}
          >
            Two Products, One Platform
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div
              data-animate
              id="tie-card"
              className={`p-10 rounded-lg transition-all duration-1000 ${
                isVisible['tie-card'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ 
                backgroundColor: 'var(--theme-surface)',
                border: '3px solid var(--theme-primary)'
              }}
            >
              <div className="text-5xl mb-6">🔍</div>
              <h3 
                className="text-3xl font-bold mb-4"
                style={{ color: 'var(--theme-primary)' }}
              >
                Tutor Insight Engine
              </h3>
              <p className="text-gray-600 mb-6 text-lg">
                Real-time visibility into every tutoring session
              </p>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="mr-3">✓</span>
                  <span>Automated session tracking & recording</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3">✓</span>
                  <span>AI-powered summaries & insights</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3">✓</span>
                  <span>Progress tracking & analytics</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3">✓</span>
                  <span>Parent & student dashboards</span>
                </li>
              </ul>
            </div>

            <div
              data-animate
              id="tss-card"
              className={`p-10 rounded-lg transition-all duration-1000 ${
                isVisible['tss-card'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ 
                backgroundColor: 'var(--theme-surface)',
                border: '3px solid var(--theme-accent)'
              }}
            >
              <div className="text-5xl mb-6">🏥</div>
              <h3 
                className="text-3xl font-bold mb-4"
                style={{ color: 'var(--theme-accent)' }}
              >
                Tutor Support Suite
              </h3>
              <p className="text-gray-600 mb-6 text-lg">
                Keep students healthy and on track
              </p>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="mr-3">✓</span>
                  <span>HealthCards for at-risk students</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3">✓</span>
                  <span>Automated alerts & notifications</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3">✓</span>
                  <span>Risk assessment & recommendations</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3">✓</span>
                  <span>Intervention tracking & follow-up</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section 
        className="py-20"
        style={{ backgroundColor: 'var(--theme-hero-background)' }}
      >
        <div className="max-w-6xl mx-auto px-6">
          <h2 
            data-animate
            id="features-title"
            className={`text-4xl md:text-5xl font-bold text-center mb-16 transition-all duration-1000 ${
              isVisible['features-title'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ color: 'var(--theme-text-primary)' }}
          >
            Everything You Need
          </h2>
          
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { icon: "📹", title: "Sessions", link: "/product/sessions" },
              { icon: "🏥", title: "Health", link: "/product/health" },
              { icon: "👥", title: "People", link: "/product/people" },
              { icon: "💰", title: "Pricing", link: "/product/pricing" }
            ].map((item, index) => (
              <Link
                key={index}
                to={item.link}
                data-animate
                id={`feature-${index}`}
                className={`p-8 rounded-lg text-center transition-all duration-1000 hover:scale-105 ${
                  isVisible[`feature-${index}`] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ 
                  backgroundColor: 'var(--theme-surface)',
                  border: '2px solid var(--theme-primary)'
                }}
              >
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 
                  className="text-xl font-semibold"
                  style={{ color: 'var(--theme-primary)' }}
                >
                  {item.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section 
        className="py-20 text-center"
        style={{ backgroundColor: 'var(--theme-section-background)' }}
      >
        <div className="max-w-4xl mx-auto px-6">
          <h2 
            data-animate
            id="cta-title"
            className={`text-4xl md:text-5xl font-bold mb-8 transition-all duration-1000 ${
              isVisible['cta-title'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ color: 'var(--theme-primary)' }}
          >
            Ready to Transform Your Tutoring Business?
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
            Get Started Today
          </Link>
        </div>
      </section>
    </div>
  );
}
