import { useEffect, useState } from "react";

export default function Contact() {
  const [isVisible, setIsVisible] = useState({});
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
    inquiry: 'general'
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
    alert('Thank you for contacting us! We\'ll get back to you within 24 hours.');
  };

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
            Get in <span style={{ color: 'var(--theme-accent)' }}>Touch</span>
          </h1>
          
          <p 
            data-animate
            id="hero-description"
            className={`text-lg md:text-xl mb-12 max-w-2xl mx-auto transition-all duration-1000 ${
              isVisible['hero-description'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ color: 'var(--theme-text-secondary)' }}
          >
            Have questions? Want a demo? We'd love to hear from you.
          </p>
        </div>
      </section>

      {/* Contact Options */}
      <section 
        className="py-20"
        style={{ backgroundColor: 'var(--theme-section-background)' }}
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              {
                title: "Sales & Demos",
                description: "Interested in TransparencEd for your business?",
                contact: "sales@transparenced.com",
                icon: "💼"
              },
              {
                title: "Support",
                description: "Need help with your account?",
                contact: "support@transparenced.com",
                icon: "🤝"
              },
              {
                title: "Partnerships",
                description: "Interested in partnering with us?",
                contact: "partnerships@transparenced.com",
                icon: "🤝"
              }
            ].map((option, index) => (
              <div
                key={index}
                data-animate
                id={`contact-${index}`}
                className={`p-8 rounded-lg text-center transition-all duration-1000 hover:scale-105 ${
                  isVisible[`contact-${index}`] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ 
                  backgroundColor: 'var(--theme-surface)',
                  border: '2px solid var(--theme-primary)'
                }}
              >
                <div className="text-5xl mb-4">{option.icon}</div>
                <h3 
                  className="text-2xl font-semibold mb-3"
                  style={{ color: 'var(--theme-primary)' }}
                >
                  {option.title}
                </h3>
                <p className="text-gray-600 mb-4">{option.description}</p>
                <a 
                  href={`mailto:${option.contact}`}
                  className="font-semibold transition-colors duration-300"
                  style={{ color: 'var(--theme-accent)' }}
                  onMouseEnter={(e) => e.target.style.textDecoration = 'underline'}
                  onMouseLeave={(e) => e.target.style.textDecoration = 'none'}
                >
                  {option.contact}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section 
        className="py-20"
        style={{ backgroundColor: 'var(--theme-hero-background)' }}
      >
        <div className="max-w-3xl mx-auto px-6">
          <h2 
            data-animate
            id="form-title"
            className={`text-4xl md:text-5xl font-bold text-center mb-12 transition-all duration-1000 ${
              isVisible['form-title'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ color: 'var(--theme-text-primary)' }}
          >
            Send Us a Message
          </h2>

          <div
            data-animate
            id="form-card"
            className={`p-10 rounded-lg transition-all duration-1000 ${
              isVisible['form-card'] ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`}
            style={{ 
              backgroundColor: 'var(--theme-surface)',
              border: '3px solid var(--theme-primary)'
            }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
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
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Company/Organization
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-blue-500 outline-none transition-colors"
                  value={formData.company}
                  onChange={(e) => setFormData({...formData, company: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  What can we help you with? *
                </label>
                <select
                  required
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-blue-500 outline-none transition-colors"
                  value={formData.inquiry}
                  onChange={(e) => setFormData({...formData, inquiry: e.target.value})}
                >
                  <option value="general">General Inquiry</option>
                  <option value="demo">Request a Demo</option>
                  <option value="pricing">Pricing Question</option>
                  <option value="partnership">Partnership Opportunity</option>
                  <option value="support">Technical Support</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-700 font-medium mb-2">
                  Message *
                </label>
                <textarea
                  required
                  rows={6}
                  className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-blue-500 outline-none transition-colors resize-none"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  placeholder="Tell us a bit about your needs..."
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
                Send Message
              </button>

              <p className="text-sm text-gray-500 text-center">
                We typically respond within 24 hours during business days.
              </p>
            </form>
          </div>
        </div>
      </section>

      {/* Office Info */}
      <section 
        className="py-20"
        style={{ backgroundColor: 'var(--theme-section-background)' }}
      >
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 
            data-animate
            id="office-title"
            className={`text-4xl font-bold mb-8 transition-all duration-1000 ${
              isVisible['office-title'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ color: 'var(--theme-primary)' }}
          >
            Our Office
          </h2>
          
          <div
            data-animate
            id="office-info"
            className={`transition-all duration-1000 ${
              isVisible['office-info'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <p className="text-xl text-gray-700 mb-4">
              TransparencEd, Inc.
            </p>
            <p className="text-lg text-gray-600 mb-4">
              San Francisco Bay Area, California
            </p>
            <p className="text-lg text-gray-600">
              Remote-first company serving customers across North America
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
