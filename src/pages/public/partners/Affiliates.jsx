import { useEffect, useState } from "react";

export default function Affiliates() {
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
            Affiliate <span style={{ color: 'var(--theme-accent)' }}>Program</span>
          </h1>
          
          <h2 
            data-animate
            id="hero-subtitle"
            className={`text-2xl md:text-3xl font-semibold mb-8 transition-all duration-1000 ${
              isVisible['hero-subtitle'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ color: 'var(--theme-text-secondary)' }}
          >
            Earn 25% Recurring Commission
          </h2>
          
          <p 
            data-animate
            id="hero-description"
            className={`text-lg md:text-xl mb-12 max-w-2xl mx-auto transition-all duration-1000 ${
              isVisible['hero-description'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ color: 'var(--theme-text-secondary)' }}
          >
            Partner with TransparencEd and earn generous commissions by referring tutors and tutoring businesses to our platform.
          </p>
          
          <a 
            href="mailto:partnerships@transparenced.com?subject=Affiliate%20Program%20Inquiry"
            data-animate
            id="hero-button"
            className={`inline-block px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105 ${
              isVisible['hero-button'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ 
              backgroundColor: 'var(--theme-primary)', 
              color: 'var(--theme-text-primary)' 
            }}
          >
            Apply to Become an Affiliate
          </a>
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
            Why Become an Affiliate?
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "25% Recurring Commission",
                description: "Earn 25% of every payment from customers you refer, for as long as they stay subscribed",
                icon: "💰"
              },
              {
                title: "90-Day Cookie Window",
                description: "Get credit for referrals up to 90 days after someone clicks your link",
                icon: "⏱️"
              },
              {
                title: "High Conversion Rate",
                description: "Our 14-day free trial and transparent pricing convert visitors into customers",
                icon: "📈"
              },
              {
                title: "Marketing Materials",
                description: "Access to banners, email templates, and content to help you promote",
                icon: "🎨"
              },
              {
                title: "Dedicated Support",
                description: "Personal affiliate manager to help you maximize your earnings",
                icon: "🤝"
              },
              {
                title: "Real-Time Tracking",
                description: "Dashboard with live stats on clicks, conversions, and commissions",
                icon: "📊"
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
                <div className="text-5xl mb-4">{benefit.icon}</div>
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

      {/* Who Should Join */}
      <section 
        className="py-20"
        style={{ backgroundColor: 'var(--theme-hero-background)' }}
      >
        <div className="max-w-4xl mx-auto px-6">
          <h2 
            data-animate
            id="who-title"
            className={`text-4xl md:text-5xl font-bold text-center mb-12 transition-all duration-1000 ${
              isVisible['who-title'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ color: 'var(--theme-text-primary)' }}
          >
            Perfect For
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {[
              "Education bloggers & content creators",
              "Tutoring consultants & coaches",
              "EdTech influencers & YouTubers",
              "Education associations & networks",
              "Business coaches serving tutors",
              "SaaS review sites & comparison platforms"
            ].map((item, index) => (
              <div
                key={index}
                data-animate
                id={`who-${index}`}
                className={`flex items-start p-6 rounded-lg transition-all duration-1000 ${
                  isVisible[`who-${index}`] ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
                }`}
                style={{ 
                  backgroundColor: 'var(--theme-surface)',
                  border: '2px solid var(--theme-accent)'
                }}
              >
                <span className="text-3xl mr-4" style={{ color: 'var(--theme-accent)' }}>✓</span>
                <p className="text-lg text-gray-700">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section 
        className="py-20"
        style={{ backgroundColor: 'var(--theme-section-background)' }}
      >
        <div className="max-w-6xl mx-auto px-6">
          <h2 
            data-animate
            id="how-title"
            className={`text-4xl md:text-5xl font-bold text-center mb-16 transition-all duration-1000 ${
              isVisible['how-title'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ color: 'var(--theme-primary)' }}
          >
            How It Works
          </h2>
          
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "1", title: "Apply", description: "Fill out our simple application form" },
              { step: "2", title: "Get Approved", description: "We'll review and approve within 24 hours" },
              { step: "3", title: "Share", description: "Use your unique link to refer customers" },
              { step: "4", title: "Earn", description: "Get paid monthly via PayPal or direct deposit" }
            ].map((item, index) => (
              <div
                key={index}
                data-animate
                id={`step-${index}`}
                className={`text-center transition-all duration-1000 ${
                  isVisible[`step-${index}`] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
              >
                <div 
                  className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center text-3xl font-bold"
                  style={{ 
                    backgroundColor: 'var(--theme-primary)',
                    color: 'white'
                  }}
                >
                  {item.step}
                </div>
                <h3 
                  className="text-2xl font-bold mb-3"
                  style={{ color: 'var(--theme-primary)' }}
                >
                  {item.title}
                </h3>
                <p className="text-gray-600">{item.description}</p>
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
            Ready to Start Earning?
          </h2>
          
          <p 
            data-animate
            id="cta-subtitle"
            className={`text-xl mb-12 transition-all duration-1000 ${
              isVisible['cta-subtitle'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ color: 'var(--theme-text-secondary)' }}
          >
            Join our affiliate program and start earning recurring commissions today.
          </p>
          
          <a
            href="mailto:partnerships@transparenced.com?subject=Affiliate%20Program%20Application"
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
            Apply Now
          </a>
        </div>
      </section>
    </div>
  );
}
