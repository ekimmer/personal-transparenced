import { useEffect, useState } from "react";

export default function CaseStudies() {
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

  const caseStudies = [
    {
      company: "Elite Tutors NYC",
      type: "Tutoring Company",
      challenge: "Managing quality across 50+ tutors with no visibility into sessions",
      solution: "Implemented TransparencEd's full Tutoring OS with session recording and HealthCards",
      results: [
        "85% reduction in student churn",
        "3x increase in parent referrals",
        "Saved 15 hours/week on admin work"
      ],
      icon: "🏙️",
      testimonial: "TransparencEd transformed our business. Parents love the transparency, and we can finally quality-check our tutors at scale."
    },
    {
      company: "Sarah Chen",
      type: "Independent Tutor",
      challenge: "Spending too much time on admin and struggling to demonstrate value to parents",
      solution: "Started using automated session reports and parent dashboard",
      results: [
        "Saved 5 hours/week on reporting",
        "Increased hourly rate by 40%",
        "Doubled client base through referrals"
      ],
      icon: "👩‍🏫",
      testimonial: "The automated reports make me look so professional. Parents trust me more, and I can focus on what I do best: teaching."
    },
    {
      company: "MathMaster Academy",
      type: "Tutoring Company",
      challenge: "High student dropout rate and difficulty identifying at-risk students early",
      solution: "Deployed TSS (Tutor Support Suite) with HealthCards and alerts",
      results: [
        "40% decrease in student dropouts",
        "Catch at-risk students 2 weeks earlier",
        "92% parent satisfaction rate"
      ],
      icon: "🎓",
      testimonial: "The early warning system is a game-changer. We can intervene before students disengage, and it shows parents we care."
    },
    {
      company: "TutorHub California",
      type: "Tutoring Company",
      challenge: "Difficulty scaling beyond 100 students due to operational complexity",
      solution: "Full platform implementation with admin dashboard and team management",
      results: [
        "Scaled to 300 students in 6 months",
        "20% improvement in tutor retention",
        "Reduced administrative overhead by 60%"
      ],
      icon: "☀️",
      testimonial: "We couldn't have scaled this fast without TransparencEd. The platform handles all the complexity so we can focus on growth."
    }
  ];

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
            Case <span style={{ color: 'var(--theme-accent)' }}>Studies</span>
          </h1>
          
          <p 
            data-animate
            id="hero-description"
            className={`text-lg md:text-xl mb-12 max-w-2xl mx-auto transition-all duration-1000 ${
              isVisible['hero-description'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ color: 'var(--theme-text-secondary)' }}
          >
            See how tutors and tutoring businesses are using TransparencEd to build trust, improve outcomes, and scale.
          </p>
        </div>
      </section>

      {/* Case Studies */}
      <section 
        className="py-20"
        style={{ backgroundColor: 'var(--theme-section-background)' }}
      >
        <div className="max-w-6xl mx-auto px-6 space-y-16">
          {caseStudies.map((study, index) => (
            <div
              key={index}
              data-animate
              id={`study-${index}`}
              className={`p-10 rounded-lg transition-all duration-1000 ${
                isVisible[`study-${index}`] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ 
                backgroundColor: 'var(--theme-surface)',
                border: '3px solid var(--theme-primary)'
              }}
            >
              <div className="flex items-start mb-6">
                <div className="text-6xl mr-6">{study.icon}</div>
                <div>
                  <h2 
                    className="text-3xl font-bold mb-2"
                    style={{ color: 'var(--theme-primary)' }}
                  >
                    {study.company}
                  </h2>
                  <p className="text-gray-600 text-lg">{study.type}</p>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-8 mb-8">
                <div>
                  <h3 
                    className="text-xl font-semibold mb-3"
                    style={{ color: 'var(--theme-accent)' }}
                  >
                    Challenge
                  </h3>
                  <p className="text-gray-700">{study.challenge}</p>
                </div>

                <div>
                  <h3 
                    className="text-xl font-semibold mb-3"
                    style={{ color: 'var(--theme-accent)' }}
                  >
                    Solution
                  </h3>
                  <p className="text-gray-700">{study.solution}</p>
                </div>

                <div>
                  <h3 
                    className="text-xl font-semibold mb-3"
                    style={{ color: 'var(--theme-accent)' }}
                  >
                    Results
                  </h3>
                  <ul className="space-y-2">
                    {study.results.map((result, idx) => (
                      <li key={idx} className="flex items-start">
                        <span className="mr-2" style={{ color: 'var(--theme-accent)' }}>✓</span>
                        <span className="text-gray-700">{result}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div 
                className="p-6 rounded-lg italic"
                style={{ 
                  backgroundColor: 'var(--theme-hero-background)',
                  borderLeft: '4px solid var(--theme-accent)'
                }}
              >
                <p className="text-gray-700">"{study.testimonial}"</p>
                <p 
                  className="mt-4 font-semibold"
                  style={{ color: 'var(--theme-primary)' }}
                >
                  — {study.company}
                </p>
              </div>
            </div>
          ))}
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
            Ready to Write Your Success Story?
          </h2>
          
          <a
            href="/signup"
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
          </a>
        </div>
      </section>
    </div>
  );
}
