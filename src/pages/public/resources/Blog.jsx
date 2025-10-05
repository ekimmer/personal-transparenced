import { useEffect, useState } from "react";

export default function Blog() {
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

  const posts = [
    {
      category: 'growth',
      title: "How to Scale Your Tutoring Business Without Losing Quality",
      excerpt: "Learn the systems and processes that successful tutoring companies use to grow while maintaining high standards.",
      date: "March 15, 2025",
      readTime: "8 min read",
      icon: "📈"
    },
    {
      category: 'marketing',
      title: "The Complete Guide to Tutoring SEO in 2025",
      excerpt: "Rank higher in local search results and attract more organic tutoring leads with these proven SEO strategies.",
      date: "March 10, 2025",
      readTime: "12 min read",
      icon: "🔍"
    },
    {
      category: 'operations',
      title: "Building Transparent Parent Communication Systems",
      excerpt: "Why transparency builds trust, and how to implement it without creating more work for your tutors.",
      date: "March 5, 2025",
      readTime: "6 min read",
      icon: "💬"
    },
    {
      category: 'growth',
      title: "From Solo Tutor to Tutoring Company: A Roadmap",
      excerpt: "Step-by-step guide to hiring your first tutors and transitioning from solopreneur to business owner.",
      date: "February 28, 2025",
      readTime: "10 min read",
      icon: "🗺️"
    },
    {
      category: 'marketing',
      title: "Referral Programs That Actually Work",
      excerpt: "Real examples and templates for referral programs that turn satisfied parents into your best marketers.",
      date: "February 20, 2025",
      readTime: "7 min read",
      icon: "🎁"
    },
    {
      category: 'operations',
      title: "Reducing Student Churn: Early Warning Systems",
      excerpt: "How to identify at-risk students before they disengage and what to do about it.",
      date: "February 15, 2025",
      readTime: "9 min read",
      icon: "🚨"
    }
  ];

  const filteredPosts = selectedCategory === 'all' 
    ? posts 
    : posts.filter(p => p.category === selectedCategory);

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
            Blog & <span style={{ color: 'var(--theme-accent)' }}>Guides</span>
          </h1>
          
          <p 
            data-animate
            id="hero-description"
            className={`text-lg md:text-xl mb-12 max-w-2xl mx-auto transition-all duration-1000 ${
              isVisible['hero-description'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ color: 'var(--theme-text-secondary)' }}
          >
            Insights, strategies, and practical advice for growing your tutoring business.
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
            {['all', 'growth', 'marketing', 'operations'].map((category) => (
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

      {/* Blog Posts Grid */}
      <section 
        className="py-20"
        style={{ backgroundColor: 'var(--theme-section-background)' }}
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post, index) => (
              <div
                key={index}
                data-animate
                id={`post-${index}`}
                className={`p-8 rounded-lg transition-all duration-1000 hover:scale-105 cursor-pointer ${
                  isVisible[`post-${index}`] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ 
                  backgroundColor: 'var(--theme-surface)',
                  border: '2px solid var(--theme-primary)'
                }}
              >
                <div className="text-5xl mb-4">{post.icon}</div>
                
                <div className="flex items-center gap-2 mb-3">
                  <span 
                    className="text-xs font-semibold px-3 py-1 rounded-full"
                    style={{ 
                      backgroundColor: 'var(--theme-accent)',
                      color: 'white'
                    }}
                  >
                    {post.category.toUpperCase()}
                  </span>
                </div>

                <h3 
                  className="text-xl font-bold mb-3"
                  style={{ color: 'var(--theme-primary)' }}
                >
                  {post.title}
                </h3>
                
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                  {post.excerpt}
                </p>

                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span>{post.date}</span>
                  <span>{post.readTime}</span>
                </div>

                <button 
                  className="mt-4 text-sm font-semibold transition-colors duration-300"
                  style={{ color: 'var(--theme-accent)' }}
                  onMouseEnter={(e) => e.target.style.textDecoration = 'underline'}
                  onMouseLeave={(e) => e.target.style.textDecoration = 'none'}
                >
                  Read More →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section 
        className="py-20 text-center"
        style={{ backgroundColor: 'var(--theme-hero-background)' }}
      >
        <div className="max-w-2xl mx-auto px-6">
          <h2 
            data-animate
            id="newsletter-title"
            className={`text-4xl font-bold mb-6 transition-all duration-1000 ${
              isVisible['newsletter-title'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ color: 'var(--theme-text-primary)' }}
          >
            Get Weekly Tutoring Tips
          </h2>
          
          <p 
            data-animate
            id="newsletter-description"
            className={`text-lg mb-8 transition-all duration-1000 ${
              isVisible['newsletter-description'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
            style={{ color: 'var(--theme-text-secondary)' }}
          >
            Join 1,000+ tutors getting actionable insights delivered to their inbox
          </p>

          <div 
            data-animate
            id="newsletter-form"
            className={`flex gap-3 max-w-md mx-auto transition-all duration-1000 ${
              isVisible['newsletter-form'] ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-lg border-2 border-gray-300 focus:border-blue-500 outline-none"
            />
            <button
              className="px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:scale-105"
              style={{ 
                backgroundColor: 'var(--theme-primary)', 
                color: 'white'
              }}
            >
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
