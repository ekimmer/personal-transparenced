import { useEffect, useState } from "react";

export default function About() {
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
            About <span style={{ color: 'var(--theme-accent)' }}>TransparencEd</span>
          </h1>
          
          <p 
            data-animate
            id="hero-description"
            className={`text-lg md:text-xl mb-12 max-w-2xl mx-auto transition-all duration-1000 ${
              isVisible['hero-description'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ color: 'var(--theme-text-secondary)' }}
          >
            We're on a mission to bring transparency to education by making every tutoring session count.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section 
        className="py-20"
        style={{ backgroundColor: 'var(--theme-section-background)' }}
      >
        <div className="max-w-4xl mx-auto px-6">
          <h2 
            data-animate
            id="mission-title"
            className={`text-4xl md:text-5xl font-bold text-center mb-12 transition-all duration-1000 ${
              isVisible['mission-title'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ color: 'var(--theme-primary)' }}
          >
            Our Mission
          </h2>
          
          <div
            data-animate
            id="mission-content"
            className={`p-10 rounded-lg transition-all duration-1000 ${
              isVisible['mission-content'] ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`}
            style={{ 
              backgroundColor: 'var(--theme-surface)',
              border: '3px solid var(--theme-primary)'
            }}
          >
            <p className="text-xl text-gray-700 leading-relaxed mb-6">
              Parents invest thousands of dollars in tutoring, often with little visibility into what's actually happening in those sessions. Tutors work hard but struggle to demonstrate their impact. Tutoring businesses scale but lose quality along the way.
            </p>
            <p className="text-xl text-gray-700 leading-relaxed mb-6">
              We built TransparencEd to solve this problem. Our platform automatically tracks, analyzes, and reports on every tutoring session—giving parents peace of mind, tutors powerful tools, and businesses the insights they need to maintain quality at scale.
            </p>
            <p className="text-xl font-semibold" style={{ color: 'var(--theme-primary)' }}>
              Transparency builds trust. Trust drives better outcomes. Better outcomes change lives.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section 
        className="py-20"
        style={{ backgroundColor: 'var(--theme-hero-background)' }}
      >
        <div className="max-w-4xl mx-auto px-6">
          <h2 
            data-animate
            id="story-title"
            className={`text-4xl md:text-5xl font-bold text-center mb-12 transition-all duration-1000 ${
              isVisible['story-title'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ color: 'var(--theme-text-primary)' }}
          >
            Our Story
          </h2>
          
          <div
            data-animate
            id="story-content"
            className={`space-y-6 transition-all duration-1000 ${
              isVisible['story-content'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <p className="text-lg text-gray-700 leading-relaxed">
              TransparencEd was founded by former educators and ed-tech professionals who saw firsthand how the lack of transparency in tutoring was hurting everyone involved.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              After running a successful tutoring business and watching it struggle with quality control as it grew, our founders knew there had to be a better way. They spent two years talking to hundreds of tutors, parents, and education leaders to understand the real problems.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              The result is TransparencEd: a platform that combines automated session tracking, AI-powered insights, and early warning systems to create the first true "operating system" for tutoring businesses.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Today, we serve solo tutors and tutoring companies across North America, helping them build trust, improve outcomes, and scale sustainably.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section 
        className="py-20"
        style={{ backgroundColor: 'var(--theme-section-background)' }}
      >
        <div className="max-w-6xl mx-auto px-6">
          <h2 
            data-animate
            id="values-title"
            className={`text-4xl md:text-5xl font-bold text-center mb-16 transition-all duration-1000 ${
              isVisible['values-title'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ color: 'var(--theme-primary)' }}
          >
            Our Values
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Transparency First",
                description: "We practice what we preach. Clear pricing, honest communication, and open processes.",
                icon: "🔍"
              },
              {
                title: "Educators at Heart",
                description: "We're building for educators, by educators. Education isn't just our market—it's our calling.",
                icon: "❤️"
              },
              {
                title: "Privacy & Security",
                description: "Student data is sacred. We're FERPA-compliant and take security seriously.",
                icon: "🔒"
              },
              {
                title: "Continuous Improvement",
                description: "We listen to our customers and ship improvements every week.",
                icon: "🚀"
              },
              {
                title: "Accessible to All",
                description: "Great tools shouldn't just be for big companies. We serve solo tutors to enterprises.",
                icon: "🌍"
              },
              {
                title: "Results Over Features",
                description: "We measure success by customer outcomes, not feature count.",
                icon: "📈"
              }
            ].map((value, index) => (
              <div
                key={index}
                data-animate
                id={`value-${index}`}
                className={`p-8 rounded-lg transition-all duration-1000 hover:scale-105 ${
                  isVisible[`value-${index}`] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ 
                  backgroundColor: 'var(--theme-surface)',
                  border: '2px solid var(--theme-primary)'
                }}
              >
                <div className="text-5xl mb-4">{value.icon}</div>
                <h3 
                  className="text-2xl font-semibold mb-4"
                  style={{ color: 'var(--theme-primary)' }}
                >
                  {value.title}
                </h3>
                <p className="text-gray-600">{value.description}</p>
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
            Join Us in Transforming Education
          </h2>
          
          <div 
            data-animate
            id="cta-buttons"
            className={`flex flex-col sm:flex-row gap-4 justify-center transition-all duration-1000 ${
              isVisible['cta-buttons'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <a
              href="/signup"
              className="px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105"
              style={{ 
                backgroundColor: 'var(--theme-primary)', 
                color: 'var(--theme-text-primary)' 
              }}
            >
              Get Started
            </a>
            <a
              href="/comopany/contact"
              className="px-8 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105 border-2"
              style={{ 
                backgroundColor: 'transparent',
                borderColor: 'var(--theme-text-primary)',
                color: 'var(--theme-text-primary)' 
              }}
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
