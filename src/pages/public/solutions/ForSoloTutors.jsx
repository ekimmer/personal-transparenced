import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function ForSoloTutors() {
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
            For Solo <span style={{ color: 'var(--theme-accent)' }}>Tutors</span>
          </h1>
          
          <h2 
            data-animate
            id="hero-subtitle"
            className={`text-2xl md:text-3xl font-semibold mb-8 transition-all duration-1000 ${
              isVisible['hero-subtitle'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ color: 'var(--theme-text-secondary)' }}
          >
            Build Trust, Scale Your Practice
          </h2>
          
          <p 
            data-animate
            id="hero-description"
            className={`text-lg md:text-xl mb-12 max-w-2xl mx-auto transition-all duration-1000 ${
              isVisible['hero-description'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ color: 'var(--theme-text-secondary)' }}
          >
            Show parents exactly what happens in your sessions. Track progress automatically. Get more referrals with transparent, professional reporting.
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
              Get Started Free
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

      {/* Benefits Section */}
      <section 
        className="py-20"
        style={{ backgroundColor: 'var(--theme-section-background)' }}
      >
        <div className="max-w-6xl mx-auto px-6">
          <h2 
            data-animate
            id="benefits-title"
            className={`text-4xl md:text-5xl font-bold text-center mb-16 transition-all duration-1000 ${
              isVisible['benefits-title'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ color: 'var(--theme-primary)' }}
          >
            Why Independent Tutors Love TransparencEd
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "Automated Session Reports",
                description: "Professional PDF reports sent automatically after every session",
                icon: "📄"
              },
              {
                title: "Parent Dashboard",
                description: "Give parents 24/7 access to progress tracking and session history",
                icon: "👨‍👩‍👧"
              },
              {
                title: "More Referrals",
                description: "Transparent reporting builds trust and increases word-of-mouth",
                icon: "🚀"
              },
              {
                title: "Save Time",
                description: "Spend less time on admin work, more time teaching",
                icon: "⏰"
              }
            ].map((benefit, index) => (
              <div
                key={index}
                data-animate
                id={`benefit-${index}`}
                className={`p-8 rounded-lg transition-all duration-1000 hover:scale-105 ${
                  isVisible[`benefit-${index}`] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ 
                  backgroundColor: 'var(--theme-surface)',
                  border: '2px solid var(--theme-primary)'
                }}
              >
                <div className="text-4xl mb-4">{benefit.icon}</div>
                <h3 
                  className="text-2xl font-semibold mb-4"
                  style={{ color: 'var(--theme-primary)' }}
                >
                  {benefit.title}
                </h3>
                <p className="text-gray-600">{benefit.description}</p>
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
            Ready to Grow Your Tutoring Practice?
          </h2>
          
          <p 
            data-animate
            id="cta-subtitle"
            className={`text-xl mb-12 transition-all duration-1000 ${
              isVisible['cta-subtitle'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ color: 'var(--theme-text-secondary)' }}
          >
            Join independent tutors who are building trust and scaling their business with TransparencEd.
          </p>
          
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
            Start Free Trial
          </Link>
        </div>
      </section>
    </div>
  );
}
