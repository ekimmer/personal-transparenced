import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function People() {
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
            Built for <span style={{ color: 'var(--theme-accent)' }}>Everyone</span>
          </h1>
          
          <h2 
            data-animate
            id="hero-subtitle"
            className={`text-2xl md:text-3xl font-semibold mb-8 transition-all duration-1000 ${
              isVisible['hero-subtitle'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ color: 'var(--theme-text-secondary)' }}
          >
            Tailored Views for Parents, Students, Tutors & Admins
          </h2>
          
          <p 
            data-animate
            id="hero-description"
            className={`text-lg md:text-xl mb-12 max-w-2xl mx-auto transition-all duration-1000 ${
              isVisible['hero-description'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ color: 'var(--theme-text-secondary)' }}
          >
            Every stakeholder gets the information they need, in the format that makes sense for them.
          </p>
        </div>
      </section>

      {/* Roles Section */}
      <section 
        className="py-20"
        style={{ backgroundColor: 'var(--theme-section-background)' }}
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                role: "Parents",
                icon: "👨‍👩‍👧",
                description: "See real-time progress, session summaries, and your child's health status. Always know what's happening.",
                features: ["Progress tracking", "Session summaries", "Health status", "Communication hub"]
              },
              {
                role: "Students",
                icon: "🎓",
                description: "Track your own progress, review session notes, and see what you're working toward.",
                features: ["Personal dashboard", "Goals & progress", "Session history", "Resource library"]
              },
              {
                role: "Tutors",
                icon: "👨‍🏫",
                description: "Manage your schedule, track student progress, and access resources—all in one place.",
                features: ["Calendar & scheduling", "Student profiles", "Session tools", "Resource center"]
              },
              {
                role: "Admins",
                icon: "💼",
                description: "Complete oversight of your tutoring business with powerful analytics and management tools.",
                features: ["Team dashboard", "Analytics & reporting", "User management", "System settings"]
              }
            ].map((item, index) => (
              <div
                key={index}
                data-animate
                id={`role-${index}`}
                className={`p-10 rounded-lg transition-all duration-1000 hover:scale-105 ${
                  isVisible[`role-${index}`] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ 
                  backgroundColor: 'var(--theme-surface)',
                  border: '2px solid var(--theme-primary)'
                }}
              >
                <div className="text-6xl mb-6">{item.icon}</div>
                <h3 
                  className="text-3xl font-bold mb-4"
                  style={{ color: 'var(--theme-primary)' }}
                >
                  {item.role}
                </h3>
                <p className="text-gray-600 text-lg mb-6">{item.description}</p>
                <ul className="space-y-2">
                  {item.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="mr-2" style={{ color: 'var(--theme-accent)' }}>✓</span>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Key Benefits */}
      <section 
        className="py-20"
        style={{ backgroundColor: 'var(--theme-hero-background)' }}
      >
        <div className="max-w-4xl mx-auto px-6">
          <h2 
            data-animate
            id="benefits-title"
            className={`text-4xl md:text-5xl font-bold text-center mb-12 transition-all duration-1000 ${
              isVisible['benefits-title'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ color: 'var(--theme-text-primary)' }}
          >
            One Platform, Perfect for Everyone
          </h2>
          
          <div className="space-y-8">
            {[
              "Role-based access controls ensure everyone sees only what they need",
              "Customizable dashboards adapt to each user's workflow",
              "Seamless communication between all stakeholders",
              "Mobile-friendly design works on any device"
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
                <p className="text-xl" style={{ color: 'var(--theme-text-secondary)' }}>{benefit}</p>
              </div>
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
            Experience It From Your Perspective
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
