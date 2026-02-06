import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function TutoringConsultantKit() {
  const [isVisible, setIsVisible] = useState({});
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: ''
  });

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

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    alert('Thank you! Check your email for the Tutoring Consultant Kit.');
  };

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
            Tutoring Consultant <span style={{ color: 'var(--theme-accent)' }}>Kit</span>
          </h1>
          
          <h2 
            data-animate
            id="hero-subtitle"
            className={`text-2xl md:text-3xl font-semibold mb-8 transition-all duration-1000 ${
              isVisible['hero-subtitle'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ color: 'var(--theme-text-secondary)' }}
          >
            Your Complete Guide to Building a Thriving Tutoring Business
          </h2>
          
          <p 
            data-animate
            id="hero-description"
            className={`text-lg md:text-xl mb-12 max-w-2xl mx-auto transition-all duration-1000 ${
              isVisible['hero-description'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ color: 'var(--theme-text-secondary)' }}
          >
            Free downloadable toolkit with proven strategies, templates, and frameworks for launching and scaling your tutoring business.
          </p>
        </div>
      </section>

      {/* What's Inside */}
      <section 
        className="py-20"
        style={{ backgroundColor: 'var(--theme-section-background)' }}
      >
        <div className="max-w-6xl mx-auto px-6">
          <h2 
            data-animate
            id="whats-inside-title"
            className={`text-4xl md:text-5xl font-bold text-center mb-16 transition-all duration-1000 ${
              isVisible['whats-inside-title'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ color: 'var(--theme-primary)' }}
          >
            What's Inside the Kit
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "Business Planning Framework",
                description: "Step-by-step guide to defining your niche, pricing, and growth strategy",
                icon: "📋"
              },
              {
                title: "Marketing Templates",
                description: "Ready-to-use email sequences, social media posts, and ad copy",
                icon: "📢"
              },
              {
                title: "Client Onboarding Process",
                description: "Complete workflow from inquiry to first session",
                icon: "🎯"
              },
              {
                title: "Pricing Calculator",
                description: "Excel template to calculate your optimal hourly rate",
                icon: "💰"
              },
              {
                title: "Session Structure Guide",
                description: "Proven framework for effective tutoring sessions",
                icon: "📚"
              },
              {
                title: "Growth Playbook",
                description: "Strategies for scaling from solo tutor to tutoring company",
                icon: "🚀"
              }
            ].map((item, index) => (
              <div
                key={index}
                data-animate
                id={`item-${index}`}
                className={`p-8 rounded-lg transition-all duration-1000 hover:scale-105 ${
                  isVisible[`item-${index}`] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ 
                  backgroundColor: 'var(--theme-surface)',
                  border: '2px solid var(--theme-primary)'
                }}
              >
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 
                  className="text-2xl font-semibold mb-3"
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

      {/* Download Form */}
      <section 
        className="py-20"
        style={{ backgroundColor: 'var(--theme-hero-background)' }}
      >
        <div className="max-w-2xl mx-auto px-6">
          <div
            data-animate
            id="form-card"
            className={`p-10 rounded-lg transition-all duration-1000 ${
              isVisible['form-card'] ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`}
            style={{ 
              backgroundColor: 'var(--theme-surface)',
              border: '3px solid var(--theme-accent)'
            }}
          >
            <h2 
              className="text-3xl font-bold text-center mb-6"
              style={{ color: 'var(--theme-primary)' }}
            >
              Download Your Free Kit
            </h2>
            <p className="text-center text-gray-600 mb-8">
              Enter your details below to get instant access
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-blue-500 outline-none transition-colors"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-blue-500 outline-none transition-colors"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Company/Business Name (Optional)
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-blue-500 outline-none transition-colors"
                  value={formData.company}
                  onChange={(e) => setFormData({...formData, company: e.target.value})}
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:scale-105"
                style={{ 
                  backgroundColor: 'var(--theme-primary)', 
                  color: 'white'
                }}
              >
                Download Free Kit
              </button>

              <p className="text-sm text-gray-500 text-center">
                By downloading, you agree to receive occasional emails from TransparencEd. Unsubscribe anytime.
              </p>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
