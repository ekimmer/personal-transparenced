import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Pricing() {
  const [isVisible, setIsVisible] = useState({});
  const [billingPeriod, setBillingPeriod] = useState('monthly'); // 'monthly' or 'yearly'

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

  const plans = [
    {
      name: "Solo Tutor",
      description: "Perfect for independent tutors",
      monthlyPrice: "$49",
      yearlyPrice: "$490",
      features: [
        "Up to 30 sessions/month",
        "Automated session reports",
        "Parent dashboard access",
        "Basic analytics",
        "Email support"
      ],
      cta: "Start Free Trial",
      highlighted: false
    },
    {
      name: "Professional",
      description: "For growing tutoring businesses",
      monthlyPrice: "$149",
      yearlyPrice: "$1,490",
      features: [
        "Unlimited sessions",
        "Up to 10 tutors",
        "HealthCards & alerts",
        "Advanced analytics",
        "Branded reports",
        "Priority support"
      ],
      cta: "Start Free Trial",
      highlighted: true
    },
    {
      name: "Enterprise",
      description: "For established tutoring companies",
      monthlyPrice: "Custom",
      yearlyPrice: "Custom",
      features: [
        "Unlimited everything",
        "Unlimited tutors",
        "Custom integrations",
        "Dedicated support",
        "Custom training",
        "SLA guarantee"
      ],
      cta: "Contact Sales",
      highlighted: false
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
            Simple, <span style={{ color: 'var(--theme-accent)' }}>Transparent</span> Pricing
          </h1>
          
          <p 
            data-animate
            id="hero-description"
            className={`text-lg md:text-xl mb-8 max-w-2xl mx-auto transition-all duration-1000 ${
              isVisible['hero-description'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ color: 'var(--theme-text-secondary)' }}
          >
            Choose the plan that fits your business. All plans include a 14-day free trial.
          </p>

          {/* Billing Toggle */}
          <div 
            data-animate
            id="billing-toggle"
            className={`flex items-center justify-center gap-4 mb-8 transition-all duration-1000 ${
              isVisible['billing-toggle'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <span 
              className={`text-lg ${billingPeriod === 'monthly' ? 'font-bold' : ''}`}
              style={{ color: 'var(--theme-text-primary)' }}
            >
              Monthly
            </span>
            <button
              onClick={() => setBillingPeriod(billingPeriod === 'monthly' ? 'yearly' : 'monthly')}
              className="relative w-14 h-7 rounded-full transition-colors duration-300"
              style={{ backgroundColor: billingPeriod === 'yearly' ? 'var(--theme-primary)' : '#ccc' }}
            >
              <div 
                className="absolute top-1 left-1 w-5 h-5 bg-white rounded-full transition-transform duration-300"
                style={{ transform: billingPeriod === 'yearly' ? 'translateX(28px)' : 'translateX(0)' }}
              />
            </button>
            <span 
              className={`text-lg ${billingPeriod === 'yearly' ? 'font-bold' : ''}`}
              style={{ color: 'var(--theme-text-primary)' }}
            >
              Yearly <span className="text-sm" style={{ color: 'var(--theme-accent)' }}>(Save 17%)</span>
            </span>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section 
        className="py-20"
        style={{ backgroundColor: 'var(--theme-section-background)' }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <div
                key={index}
                data-animate
                id={`plan-${index}`}
                className={`p-8 rounded-lg transition-all duration-1000 hover:scale-105 relative ${
                  isVisible[`plan-${index}`] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ 
                  backgroundColor: 'var(--theme-surface)',
                  border: plan.highlighted ? '3px solid var(--theme-accent)' : '2px solid var(--theme-primary)',
                  transform: plan.highlighted ? 'scale(1.05)' : 'scale(1)'
                }}
              >
                {plan.highlighted && (
                  <div 
                    className="absolute -top-4 left-1/2 transform -translate-x-1/2 px-4 py-1 rounded-full text-white text-sm font-bold"
                    style={{ backgroundColor: 'var(--theme-accent)' }}
                  >
                    MOST POPULAR
                  </div>
                )}
                
                <h3 
                  className="text-2xl font-bold mb-2"
                  style={{ color: 'var(--theme-primary)' }}
                >
                  {plan.name}
                </h3>
                <p className="text-gray-600 mb-6">{plan.description}</p>
                
                <div className="mb-6">
                  <span 
                    className="text-5xl font-bold"
                    style={{ color: 'var(--theme-primary)' }}
                  >
                    {billingPeriod === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice}
                  </span>
                  {plan.monthlyPrice !== 'Custom' && (
                    <span className="text-gray-600 ml-2">
                      /{billingPeriod === 'monthly' ? 'month' : 'year'}
                    </span>
                  )}
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="mr-2" style={{ color: 'var(--theme-accent)' }}>✓</span>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to={plan.cta === "Contact Sales" ? "mailto:info@transparenced.com" : "/signup"}
                  className="block w-full py-3 px-6 rounded-lg font-semibold text-center transition-all duration-300 hover:scale-105"
                  style={{ 
                    backgroundColor: plan.highlighted ? 'var(--theme-accent)' : 'var(--theme-primary)',
                    color: 'white'
                  }}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section 
        className="py-20"
        style={{ backgroundColor: 'var(--theme-hero-background)' }}
      >
        <div className="max-w-4xl mx-auto px-6">
          <h2 
            data-animate
            id="faq-title"
            className={`text-4xl md:text-5xl font-bold text-center mb-12 transition-all duration-1000 ${
              isVisible['faq-title'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ color: 'var(--theme-text-primary)' }}
          >
            Frequently Asked Questions
          </h2>
          
          <div className="space-y-6">
            {[
              {
                question: "Do you offer a free trial?",
                answer: "Yes! All plans include a 14-day free trial. No credit card required."
              },
              {
                question: "Can I change plans later?",
                answer: "Absolutely. You can upgrade or downgrade at any time."
              },
              {
                question: "What payment methods do you accept?",
                answer: "We accept all major credit cards and ACH transfers for annual plans."
              },
              {
                question: "Is there a setup fee?",
                answer: "No setup fees. Ever."
              }
            ].map((faq, index) => (
              <div
                key={index}
                data-animate
                id={`faq-${index}`}
                className={`p-6 rounded-lg transition-all duration-1000 ${
                  isVisible[`faq-${index}`] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ 
                  backgroundColor: 'var(--theme-surface)',
                  border: '1px solid var(--theme-primary)'
                }}
              >
                <h3 
                  className="text-xl font-semibold mb-3"
                  style={{ color: 'var(--theme-primary)' }}
                >
                  {faq.question}
                </h3>
                <p className="text-gray-700">{faq.answer}</p>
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
            Ready to Get Started?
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
            Start Your Free Trial
          </Link>
        </div>
      </section>
    </div>
  );
}
