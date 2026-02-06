import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function ForTutoringCompanies() {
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
            For Tutoring <span style={{ color: 'var(--theme-accent)' }}>Companies</span>
          </h1>
          
          <h2 
            data-animate
            id="hero-subtitle"
            className={`text-2xl md:text-3xl font-semibold mb-8 transition-all duration-1000 ${
              isVisible['hero-subtitle'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ color: 'var(--theme-text-secondary)' }}
          >
            Scale Your Business with Complete Visibility
          </h2>
          
          <p 
            data-animate
            id="hero-description"
            className={`text-lg md:text-xl mb-12 max-w-2xl mx-auto transition-all duration-1000 ${
              isVisible['hero-description'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ color: 'var(--theme-text-secondary)' }}
          >
            Monitor session quality across your entire team. Identify at-risk students. Automate reporting. Build a reputation for transparency that drives growth.
          </p>
          
          <div 
            data-animate
            id="hero-buttons"
            className={`flex flex-col sm:flex-row gap-4 justify-center transition-all duration-1000 ${
              isVisible['hero-buttons'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <a 
              href="mailto:info@transparenced.com" 
              className="px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105"
              style={{ 
                backgroundColor: 'var(--theme-primary)', 
                color: 'var(--theme-text-primary)' 
              }}
            >
              Request Demo
            </a>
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

      {/* Features Section */}
      <section 
        className="py-20"
        style={{ backgroundColor: 'var(--theme-section-background)' }}
      >
        <div className="max-w-6xl mx-auto px-6">
          <h2 
            data-animate
            id="features-title"
            className={`text-4xl md:text-5xl font-bold text-center mb-16 transition-all duration-1000 ${
              isVisible['features-title'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ color: 'var(--theme-primary)' }}
          >
            Built for Growing Tutoring Businesses
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Team Performance Tracking",
                description: "Monitor tutor quality, session completion rates, and student satisfaction across your entire team",
                icon: "📊"
              },
              {
                title: "Early Warning System",
                description: "Automated alerts for at-risk students and sessions needing attention",
                icon: "🚨"
              },
              {
                title: "Branded Reports",
                description: "Fully customized reports with your logo and brand colors",
                icon: "🎨"
              },
              {
                title: "Admin Dashboard",
                description: "Complete oversight of all students, tutors, and sessions in one place",
                icon: "💼"
              },
              {
                title: "Scalable Infrastructure",
                description: "Built to handle hundreds of tutors and thousands of sessions",
                icon: "🏗️"
              },
              {
                title: "FERPA Compliant",
                description: "Security and privacy workflows aligned with education standards",
                icon: "🔒"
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
                  border: '2px solid var(--theme-primary)'
                }}
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 
                  className="text-xl font-semibold mb-4"
                  style={{ color: 'var(--theme-primary)' }}
                >
                  {feature.title}
                </h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section 
        className="py-20 text-center"
        style={{ background: 'var(--theme-hero-background)' }}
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
            Ready to Scale Your Tutoring Company?
          </h2>
          
          <p 
            data-animate
            id="cta-subtitle"
            className={`text-xl mb-12 transition-all duration-1000 ${
              isVisible['cta-subtitle'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ color: 'var(--theme-text-secondary)' }}
          >
            See how TransparencEd can transform your operations and accelerate growth.
          </p>
          
          <a
            href="mailto:info@transparenced.com"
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
            Schedule a Demo
          </a>
        </div>
      </section>
    </div>
  );
}
