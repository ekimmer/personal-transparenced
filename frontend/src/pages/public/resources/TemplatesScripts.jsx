import { useEffect, useState } from "react";

export default function TemplatesScripts() {
  const [isVisible, setIsVisible] = useState({});
  const [selectedCategory, setSelectedCategory] = useState('all');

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

  const templates = [
    {
      category: 'email',
      title: "Welcome Email Sequence",
      description: "3-email sequence for onboarding new tutoring clients",
      icon: "📧"
    },
    {
      category: 'email',
      title: "Re-engagement Campaign",
      description: "Win back inactive clients with this proven email series",
      icon: "🔄"
    },
    {
      category: 'ads',
      title: "Facebook Ad Templates",
      description: "5 high-converting ad templates for tutoring services",
      icon: "📱"
    },
    {
      category: 'ads',
      title: "Google Ads Scripts",
      description: "Copy-paste ad copy that drives qualified leads",
      icon: "🔍"
    },
    {
      category: 'referral',
      title: "Referral Program Template",
      description: "Complete referral program with incentive structure",
      icon: "🎁"
    },
    {
      category: 'referral',
      title: "Referral Ask Scripts",
      description: "Natural ways to ask satisfied clients for referrals",
      icon: "💬"
    },
    {
      category: 'email',
      title: "Session Reminder Template",
      description: "Reduce no-shows with professional reminder emails",
      icon: "⏰"
    },
    {
      category: 'referral',
      title: "Thank You & Review Request",
      description: "Gracefully request testimonials and reviews",
      icon: "⭐"
    }
  ];

  const filteredTemplates = selectedCategory === 'all' 
    ? templates 
    : templates.filter(t => t.category === selectedCategory);

  return (
    <div className="font-sans min-h-screen select-none">
      {/* Hero Section */}
      <section 
        className="min-h-[70vh] flex flex-col items-center justify-center relative pt-20"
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
            Templates & <span style={{ color: 'var(--theme-accent)' }}>Scripts</span>
          </h1>
          
          <p 
            data-animate
            id="hero-description"
            className={`text-lg md:text-xl mb-12 max-w-2xl mx-auto transition-all duration-1000 ${
              isVisible['hero-description'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ color: 'var(--theme-text-secondary)' }}
          >
            Ready-to-use email templates, ad copy, and referral scripts to help you market and grow your tutoring business.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section 
        className="py-10"
        style={{ backgroundColor: 'var(--theme-section-background)' }}
      >
        <div className="max-w-4xl mx-auto px-6">
          <div 
            data-animate
            id="filter-buttons"
            className={`flex flex-wrap justify-center gap-4 transition-all duration-1000 ${
              isVisible['filter-buttons'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            {['all', 'email', 'ads', 'referral'].map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className="px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105"
                style={{ 
                  backgroundColor: selectedCategory === category ? 'var(--theme-primary)' : 'var(--theme-surface)',
                  color: selectedCategory === category ? 'white' : 'var(--theme-primary)',
                  border: `2px solid var(--theme-primary)`
                }}
              >
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Templates Grid */}
      <section 
        className="py-20"
        style={{ backgroundColor: 'var(--theme-section-background)' }}
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8">
            {filteredTemplates.map((template, index) => (
              <div
                key={index}
                data-animate
                id={`template-${index}`}
                className={`p-8 rounded-lg transition-all duration-1000 hover:scale-105 cursor-pointer ${
                  isVisible[`template-${index}`] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ 
                  backgroundColor: 'var(--theme-surface)',
                  border: '2px solid var(--theme-primary)'
                }}
              >
                <div className="flex items-start">
                  <div className="text-5xl mr-6">{template.icon}</div>
                  <div className="flex-1">
                    <h3 
                      className="text-2xl font-semibold mb-3"
                      style={{ color: 'var(--theme-primary)' }}
                    >
                      {template.title}
                    </h3>
                    <p className="text-gray-600 mb-4">{template.description}</p>
                    <button 
                      className="text-sm font-semibold transition-colors duration-300"
                      style={{ color: 'var(--theme-accent)' }}
                      onMouseEnter={(e) => e.target.style.textDecoration = 'underline'}
                      onMouseLeave={(e) => e.target.style.textDecoration = 'none'}
                    >
                      View Template →
                    </button>
                  </div>
                </div>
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
            Want More Templates?
          </h2>
          
          <p 
            data-animate
            id="cta-subtitle"
            className={`text-xl mb-12 transition-all duration-1000 ${
              isVisible['cta-subtitle'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ color: 'var(--theme-text-secondary)' }}
          >
            Get access to our complete library of templates, scripts, and resources when you sign up.
          </p>
          
          <a
            href="/resources/tutoring-consultant-kit"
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
            Download Free Consultant Kit
          </a>
        </div>
      </section>
    </div>
  );
}
