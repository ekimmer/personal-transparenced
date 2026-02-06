import { useEffect, useState } from "react";

export default function SecurityPrivacy() {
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
            Security & <span style={{ color: 'var(--theme-accent)' }}>Privacy</span>
          </h1>
          
          <p 
            data-animate
            id="hero-description"
            className={`text-lg md:text-xl mb-12 max-w-2xl mx-auto transition-all duration-1000 ${
              isVisible['hero-description'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ color: 'var(--theme-text-secondary)' }}
          >
            Student data is sacred. We're FERPA-compliant and committed to the highest standards of security and privacy.
          </p>
        </div>
      </section>

      {/* FERPA Compliance */}
      <section 
        className="py-20"
        style={{ backgroundColor: 'var(--theme-section-background)' }}
      >
        <div className="max-w-4xl mx-auto px-6">
          <div
            data-animate
            id="ferpa-card"
            className={`p-10 rounded-lg transition-all duration-1000 ${
              isVisible['ferpa-card'] ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`}
            style={{ 
              backgroundColor: 'var(--theme-surface)',
              border: '3px solid var(--theme-accent)'
            }}
          >
            <div className="flex items-center mb-6">
              <div className="text-6xl mr-6">🛡️</div>
              <h2 
                className="text-4xl font-bold"
                style={{ color: 'var(--theme-primary)' }}
              >
                FERPA-Aligned Workflows
              </h2>
            </div>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              The Family Educational Rights and Privacy Act (FERPA) is a federal law that protects student education records. TransparencEd is designed from the ground up to comply with FERPA requirements.
            </p>
            <ul className="space-y-3 text-gray-700">
              <li className="flex items-start">
                <span className="mr-3 text-2xl" style={{ color: 'var(--theme-accent)' }}>✓</span>
                <span className="text-lg">Role-based access controls ensure only authorized individuals can view student data</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3 text-2xl" style={{ color: 'var(--theme-accent)' }}>✓</span>
                <span className="text-lg">Audit logs track all access to student records</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3 text-2xl" style={{ color: 'var(--theme-accent)' }}>✓</span>
                <span className="text-lg">Parental consent workflows for data sharing</span>
              </li>
              <li className="flex items-start">
                <span className="mr-3 text-2xl" style={{ color: 'var(--theme-accent)' }}>✓</span>
                <span className="text-lg">Secure data retention and deletion policies</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Security Measures */}
      <section 
        className="py-20"
        style={{ backgroundColor: 'var(--theme-hero-background)' }}
      >
        <div className="max-w-6xl mx-auto px-6">
          <h2 
            data-animate
            id="security-title"
            className={`text-4xl md:text-5xl font-bold text-center mb-16 transition-all duration-1000 ${
              isVisible['security-title'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ color: 'var(--theme-text-primary)' }}
          >
            How We Protect Your Data
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: "End-to-End Encryption",
                description: "All data is encrypted in transit (TLS 1.3) and at rest (AES-256)",
                icon: "🔐"
              },
              {
                title: "Secure Cloud Infrastructure",
                description: "Hosted on AWS with SOC 2 Type II certified data centers",
                icon: "☁️"
              },
              {
                title: "Regular Security Audits",
                description: "Third-party penetration testing and security assessments",
                icon: "🔍"
              },
              {
                title: "Multi-Factor Authentication",
                description: "Optional MFA for all user accounts",
                icon: "🔑"
              },
              {
                title: "Automated Backups",
                description: "Daily encrypted backups with point-in-time recovery",
                icon: "💾"
              },
              {
                title: "DDoS Protection",
                description: "Enterprise-grade protection against denial of service attacks",
                icon: "🛡️"
              }
            ].map((measure, index) => (
              <div
                key={index}
                data-animate
                id={`measure-${index}`}
                className={`p-8 rounded-lg transition-all duration-1000 hover:scale-105 ${
                  isVisible[`measure-${index}`] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ 
                  backgroundColor: 'var(--theme-surface)',
                  border: '2px solid var(--theme-primary)'
                }}
              >
                <div className="text-5xl mb-4">{measure.icon}</div>
                <h3 
                  className="text-2xl font-semibold mb-4"
                  style={{ color: 'var(--theme-primary)' }}
                >
                  {measure.title}
                </h3>
                <p className="text-gray-600">{measure.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Privacy Commitment */}
      <section 
        className="py-20"
        style={{ backgroundColor: 'var(--theme-section-background)' }}
      >
        <div className="max-w-4xl mx-auto px-6">
          <h2 
            data-animate
            id="privacy-title"
            className={`text-4xl md:text-5xl font-bold text-center mb-12 transition-all duration-1000 ${
              isVisible['privacy-title'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ color: 'var(--theme-primary)' }}
          >
            Our Privacy Commitment
          </h2>
          
          <div
            data-animate
            id="privacy-content"
            className={`space-y-6 transition-all duration-1000 ${
              isVisible['privacy-content'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <div 
              className="p-8 rounded-lg"
              style={{ 
                backgroundColor: 'var(--theme-surface)',
                border: '2px solid var(--theme-primary)'
              }}
            >
              <h3 
                className="text-2xl font-semibold mb-4"
                style={{ color: 'var(--theme-primary)' }}
              >
                We Will Never:
              </h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="mr-3 text-xl">❌</span>
                  <span>Sell your data to third parties</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 text-xl">❌</span>
                  <span>Use student data for advertising</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 text-xl">❌</span>
                  <span>Share data without explicit consent</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 text-xl">❌</span>
                  <span>Train AI models on student data without permission</span>
                </li>
              </ul>
            </div>

            <div 
              className="p-8 rounded-lg"
              style={{ 
                backgroundColor: 'var(--theme-surface)',
                border: '2px solid var(--theme-accent)'
              }}
            >
              <h3 
                className="text-2xl font-semibold mb-4"
                style={{ color: 'var(--theme-accent)' }}
              >
                We Always:
              </h3>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-start">
                  <span className="mr-3 text-xl">✅</span>
                  <span>Give you complete control over your data</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 text-xl">✅</span>
                  <span>Provide data export in standard formats</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 text-xl">✅</span>
                  <span>Honor data deletion requests promptly</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-3 text-xl">✅</span>
                  <span>Maintain transparency about our practices</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section 
        className="py-20"
        style={{ backgroundColor: 'var(--theme-hero-background)' }}
      >
        <div className="max-w-6xl mx-auto px-6">
          <h2 
            data-animate
            id="cert-title"
            className={`text-4xl md:text-5xl font-bold text-center mb-12 transition-all duration-1000 ${
              isVisible['cert-title'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ color: 'var(--theme-text-primary)' }}
          >
            Certifications & Compliance
          </h2>
          
          <div 
            data-animate
            id="certs-list"
            className={`grid md:grid-cols-4 gap-6 transition-all duration-1000 ${
              isVisible['certs-list'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            {[
              { name: "FERPA", subtitle: "Compliant" },
              { name: "SOC 2", subtitle: "Type II" },
              { name: "GDPR", subtitle: "Ready" },
              { name: "CCPA", subtitle: "Compliant" }
            ].map((cert, index) => (
              <div
                key={index}
                className="p-6 rounded-lg text-center"
                style={{ 
                  backgroundColor: 'var(--theme-surface)',
                  border: '2px solid var(--theme-accent)'
                }}
              >
                <div className="text-4xl mb-3">🏆</div>
                <h3 
                  className="text-2xl font-bold"
                  style={{ color: 'var(--theme-primary)' }}
                >
                  {cert.name}
                </h3>
                <p className="text-gray-600">{cert.subtitle}</p>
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
            Questions About Security?
          </h2>
          
          <p 
            data-animate
            id="cta-subtitle"
            className={`text-xl mb-12 transition-all duration-1000 ${
              isVisible['cta-subtitle'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ color: 'var(--theme-text-secondary)' }}
          >
            Our security team is happy to answer any questions or provide additional documentation.
          </p>
          
          <a
            href="mailto:security@transparenced.com"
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
            Contact Security Team
          </a>
        </div>
      </section>
    </div>
  );
}
