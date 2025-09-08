// src/pages/Home.jsx
import { useEffect, useState, useRef } from "react";

export default function Home() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState({});
  const [scrollY, setScrollY] = useState(0);
  const heroRef = useRef(null);

  // Smooth scroll behavior
  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
  }, []);

  // Mouse tracking for parallax effects
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Scroll tracking
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Intersection Observer for animations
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
    <>
      <div className="font-sans text-gray-800 select-none">
        {/* Hero Section */}
        <section 
          ref={heroRef}
          className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-teal-500 via-blue-600 to-indigo-700 text-white px-6 text-center relative overflow-hidden"
          style={{
            background: `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(255,255,255,0.1) 0%, transparent 50%), linear-gradient(135deg, #14b8a6 0%, #2563eb 50%, #4338ca 100%)`
          }}
        >
          {/* Animated Background Elements */}
          <div className="absolute inset-0 overflow-hidden">
            <div 
              className="absolute w-96 h-96 bg-white opacity-5 rounded-full blur-3xl"
              style={{
                left: `${mousePosition.x * 0.1}px`,
                top: `${mousePosition.y * 0.1}px`,
                transform: `translate(-50%, -50%) scale(${1 + scrollY * 0.0005})`
              }}
            />
            <div 
              className="absolute w-64 h-64 bg-orange-400 opacity-10 rounded-full blur-2xl"
              style={{
                right: `${mousePosition.x * 0.05}px`,
                bottom: `${mousePosition.y * 0.05}px`,
                transform: `translate(50%, 50%) scale(${1 + scrollY * 0.0003})`
              }}
            />
          </div>

          {/* Floating Particles */}
          <div className="absolute inset-0">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="absolute w-2 h-2 bg-white opacity-20 rounded-full animate-pulse"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 3}s`,
                  animationDuration: `${2 + Math.random() * 3}s`
                }}
              />
            ))}
          </div>

          {/* Main Content */}
          <div className="relative z-10">
            <h1 
              className="text-4xl md:text-6xl font-bold mb-20 drop-shadow-lg transform transition-all duration-1000"
              style={{
                transform: `translateY(${scrollY * 0.5}px) scale(${1 + scrollY * 0.0001})`
              }}
            >
              <span className="italic bg-gradient-to-r from-white to-orange-200 bg-clip-text text-transparent animate-pulse">
                Transparenc
              </span>
              <span className="text-orange-400 drop-shadow-2xl animate-bounce">
                Ed
              </span>
            </h1>
            
            <h1 
              className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg transform transition-all duration-1000"
              style={{
                transform: `translateY(${scrollY * 0.3}px)`
              }}
            >
              <span className="bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent">
                Transparency in Tutoring,
              </span>
              <br />
              <span className="text-orange-300 animate-pulse">
                Delivered.
              </span>
            </h1>
            
            <p 
              className="text-lg md:text-xl max-w-2xl mb-8 drop-shadow-sm transform transition-all duration-1000"
              style={{
                transform: `translateY(${scrollY * 0.2}px)`
              }}
            >
              Real-time insights into session quality, student progress, and tutor
              performance—without extra admin work.
            </p>
            
            <div 
              className="flex gap-4 z-10 transform transition-all duration-1000"
              style={{
                transform: `translateY(${scrollY * 0.1}px)`
              }}
            >
              <a 
                href="#features" 
                className="group bg-white text-teal-600 font-semibold py-3 px-6 rounded-lg shadow-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl relative overflow-hidden"
              >
                <span className="relative z-10">Learn More</span>
                <div className="absolute inset-0 bg-gradient-to-r from-teal-500 to-blue-500 opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
              </a>
              <a 
                href="#contact" 
                className="group bg-teal-700 font-semibold py-3 px-6 rounded-lg shadow-lg hover:bg-teal-800 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl relative overflow-hidden"
              >
                <span className="relative z-10">Request a Demo</span>
                <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-red-500 opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
              </a>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
            <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
              <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse" />
            </div>
          </div>
        </section>

        {/* Problem / Solution */}
        <section className="py-32 bg-white relative overflow-hidden" id="features">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute inset-0" style={{
              backgroundImage: `radial-gradient(circle at 25% 25%, #14b8a6 0%, transparent 50%), radial-gradient(circle at 75% 75%, #2563eb 0%, transparent 50%)`,
              backgroundSize: '100px 100px'
            }} />
          </div>
          
          <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 relative z-10">
            <div 
              data-animate
              id="challenge-section"
              className={`transform transition-all duration-1000 ${
                isVisible['challenge-section'] ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'
              }`}
            >
              <div className="bg-gradient-to-br from-red-50 to-orange-50 p-8 rounded-2xl shadow-lg border border-red-100">
                <h2 className="text-3xl font-bold mb-6 text-red-800 flex items-center">
                  <span className="text-4xl mr-3">⚠️</span>
                  The Challenge for Tutoring Companies
                </h2>
                <ul className="space-y-3">
                  {[
                    "Inconsistent feedback collection",
                    "Hard to track holistic student growth", 
                    "No early warning for inactive relationships",
                    "Time-consuming progress reports"
                  ].map((item, index) => (
                    <li 
                      key={index}
                      className="flex items-center text-gray-700 hover:text-red-600 transition-colors duration-300"
                      style={{
                        animationDelay: `${index * 0.1}s`
                      }}
                    >
                      <span className="w-2 h-2 bg-red-400 rounded-full mr-3 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            
            <div 
              data-animate
              id="solution-section"
              className={`transform transition-all duration-1000 ${
                isVisible['solution-section'] ? 'translate-x-0 opacity-100' : 'translate-x-10 opacity-0'
              }`}
            >
              <div className="bg-gradient-to-br from-teal-50 to-blue-50 p-8 rounded-2xl shadow-lg border border-teal-100">
                <h2 className="text-3xl font-bold mb-6 text-teal-800 flex items-center">
                  <span className="text-4xl mr-3">✨</span>
                  The TransparencEd Solution
                </h2>
                <ul className="space-y-3">
                  {[
                    "Automated biweekly surveys",
                    "Admin & tutor engagement dashboards",
                    "Monthly PDF growth reports", 
                    "Inactivity alerts for quick action"
                  ].map((item, index) => (
                    <li 
                      key={index}
                      className="flex items-center text-gray-700 hover:text-teal-600 transition-colors duration-300"
                      style={{
                        animationDelay: `${index * 0.1}s`
                      }}
                    >
                      <span className="w-2 h-2 bg-teal-400 rounded-full mr-3 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-32 bg-gradient-to-br from-gray-50 to-blue-50 relative overflow-hidden">
          {/* Animated Background */}
          <div className="absolute inset-0">
            <div className="absolute top-0 left-0 w-full h-full opacity-10">
              <div 
                className="absolute w-32 h-32 bg-teal-400 rounded-full blur-xl animate-pulse"
                style={{
                  top: '20%',
                  left: '10%',
                  animationDelay: '0s'
                }}
              />
              <div 
                className="absolute w-24 h-24 bg-blue-400 rounded-full blur-xl animate-pulse"
                style={{
                  top: '60%',
                  right: '15%',
                  animationDelay: '1s'
                }}
              />
              <div 
                className="absolute w-40 h-40 bg-indigo-400 rounded-full blur-xl animate-pulse"
                style={{
                  bottom: '20%',
                  left: '50%',
                  animationDelay: '2s'
                }}
              />
            </div>
          </div>

          <div className="max-w-6xl mx-auto px-6 text-center relative z-10">
            <h2 
              data-animate
              id="how-it-works-title"
              className={`text-4xl font-bold mb-4 bg-gradient-to-r from-teal-600 to-blue-600 bg-clip-text text-transparent transform transition-all duration-1000 ${
                isVisible['how-it-works-title'] ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              }`}
            >
              How It Works
            </h2>
            <p 
              data-animate
              id="how-it-works-subtitle"
              className={`text-lg text-gray-600 mb-12 transform transition-all duration-1000 ${
                isVisible['how-it-works-subtitle'] ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              }`}
            >
              Three simple steps to transform your tutoring business
            </p>
            
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { 
                  title: "Collect", 
                  desc: "Surveys from tutors, students, parents",
                  icon: "📊",
                  color: "from-teal-500 to-teal-600",
                  bgColor: "from-teal-50 to-teal-100"
                },
                { 
                  title: "Analyze", 
                  desc: "Real-time engagement & outcome metrics",
                  icon: "🔍",
                  color: "from-blue-500 to-blue-600", 
                  bgColor: "from-blue-50 to-blue-100"
                },
                { 
                  title: "Report", 
                  desc: "Automated, branded PDF reports",
                  icon: "📈",
                  color: "from-indigo-500 to-indigo-600",
                  bgColor: "from-indigo-50 to-indigo-100"
                },
              ].map((step, i) => (
                <div
                  key={i}
                  data-animate
                  id={`step-${i}`}
                  className={`group transform transition-all duration-1000 hover:scale-105 ${
                    isVisible[`step-${i}`] ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                  }`}
                  style={{
                    animationDelay: `${i * 0.2}s`
                  }}
                >
                  <div className={`bg-gradient-to-br ${step.bgColor} p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-white/50 relative overflow-hidden`}>
                    {/* Hover Effect Background */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${step.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                    
                    {/* Step Number */}
                    <div className={`text-6xl font-bold bg-gradient-to-r ${step.color} bg-clip-text text-transparent mb-4 relative z-10`}>
                      {i + 1}
                    </div>
                    
                    {/* Icon */}
                    <div className="text-4xl mb-4 relative z-10">
                      {step.icon}
                    </div>
                    
                    {/* Content */}
                    <h3 className="text-2xl font-bold mb-3 text-gray-800 relative z-10">
                      {step.title}
                    </h3>
                    <p className="text-gray-600 relative z-10">
                      {step.desc}
                    </p>
                    
                    {/* Connecting Line (except for last item) */}
                    {i < 2 && (
                      <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-teal-400 to-blue-400 transform -translate-y-1/2 z-20" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Feature Highlights */}
        <section className="py-32 bg-white relative overflow-hidden">
          {/* Background Elements */}
          <div className="absolute inset-0">
            <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-teal-100 rounded-full blur-3xl opacity-30 animate-pulse" />
            <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-blue-100 rounded-full blur-3xl opacity-30 animate-pulse" style={{ animationDelay: '1s' }} />
          </div>

          <div className="max-w-6xl mx-auto px-6 text-center relative z-10">
            <h2 
              data-animate
              id="features-title"
              className={`text-4xl font-bold mb-4 bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent transform transition-all duration-1000 ${
                isVisible['features-title'] ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              }`}
            >
              Platform Highlights
            </h2>
            <p 
              data-animate
              id="features-subtitle"
              className={`text-lg text-gray-600 mb-12 transform transition-all duration-1000 ${
                isVisible['features-subtitle'] ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              }`}
            >
              Powerful features designed for tutoring excellence
            </p>
            
            <div className="grid md:grid-cols-4 gap-8">
              {[
                { 
                  name: "Automated Surveys", 
                  icon: "📋",
                  color: "from-teal-500 to-teal-600",
                  bgColor: "from-teal-50 to-teal-100"
                },
                { 
                  name: "Holistic Metrics", 
                  icon: "📊",
                  color: "from-blue-500 to-blue-600",
                  bgColor: "from-blue-50 to-blue-100"
                },
                { 
                  name: "Performance Tracking", 
                  icon: "🎯",
                  color: "from-indigo-500 to-indigo-600",
                  bgColor: "from-indigo-50 to-indigo-100"
                },
                { 
                  name: "Scalable Reports", 
                  icon: "📈",
                  color: "from-purple-500 to-purple-600",
                  bgColor: "from-purple-50 to-purple-100"
                },
              ].map((feature, i) => (
                <div
                  key={i}
                  data-animate
                  id={`feature-${i}`}
                  className={`group transform transition-all duration-1000 hover:scale-110 hover:-translate-y-2 ${
                    isVisible[`feature-${i}`] ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                  }`}
                  style={{
                    animationDelay: `${i * 0.1}s`
                  }}
                >
                  <div className={`bg-gradient-to-br ${feature.bgColor} p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-white/50 relative overflow-hidden`}>
                    {/* Hover Effect */}
                    <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                    
                    {/* Icon Container */}
                    <div className="relative z-10">
                      <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mb-6 mx-auto shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                        <span className="text-2xl">{feature.icon}</span>
                      </div>
                      
                      <h3 className="text-xl font-bold text-gray-800 group-hover:text-gray-900 transition-colors duration-300">
                        {feature.name}
                      </h3>
                    </div>
                    
                    {/* Floating Elements */}
                    <div className="absolute top-2 right-2 w-2 h-2 bg-white/30 rounded-full animate-ping" />
                    <div className="absolute bottom-2 left-2 w-1 h-1 bg-white/20 rounded-full animate-pulse" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Call to Action */}
        <section 
          className="py-32 bg-gradient-to-br from-teal-500 via-blue-600 to-indigo-700 text-white text-center relative overflow-hidden" 
          id="contact"
          style={{
            background: `radial-gradient(circle at ${mousePosition.x * 0.02}px ${mousePosition.y * 0.02}px, rgba(255,255,255,0.1) 0%, transparent 50%), linear-gradient(135deg, #14b8a6 0%, #2563eb 50%, #4338ca 100%)`
          }}
        >
          {/* Animated Background Elements */}
          <div className="absolute inset-0 overflow-hidden">
            <div 
              className="absolute w-96 h-96 bg-white opacity-5 rounded-full blur-3xl animate-pulse"
              style={{
                top: '20%',
                left: '20%',
                animationDelay: '0s'
              }}
            />
            <div 
              className="absolute w-64 h-64 bg-orange-400 opacity-10 rounded-full blur-2xl animate-pulse"
              style={{
                bottom: '20%',
                right: '20%',
                animationDelay: '2s'
              }}
            />
          </div>

          {/* Floating Elements */}
          <div className="absolute inset-0">
            {[...Array(15)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-white opacity-30 rounded-full animate-pulse"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 4}s`,
                  animationDuration: `${3 + Math.random() * 2}s`
                }}
              />
            ))}
          </div>

          <div className="max-w-4xl mx-auto px-6 relative z-10">
            <h2 
              data-animate
              id="cta-title"
              className={`text-4xl md:text-5xl font-bold mb-6 transform transition-all duration-1000 ${
                isVisible['cta-title'] ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              }`}
            >
              <span className="bg-gradient-to-r from-white to-orange-200 bg-clip-text text-transparent">
                Ready to Make Every
              </span>
              <br />
              <span className="text-orange-300 animate-pulse">
                Tutoring Session Count?
              </span>
            </h2>
            
            <p 
              data-animate
              id="cta-subtitle"
              className={`text-xl mb-12 text-blue-100 transform transition-all duration-1000 ${
                isVisible['cta-subtitle'] ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              }`}
            >
              Start tracking student outcomes and tutor performance effortlessly.
            </p>
            
            <div 
              data-animate
              id="cta-buttons"
              className={`flex flex-col sm:flex-row gap-6 justify-center items-center transform transition-all duration-1000 ${
                isVisible['cta-buttons'] ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              }`}
            >
              <a
                href="mailto:info@transparenced.com"
                className="group bg-white text-teal-600 font-bold py-4 px-8 rounded-xl shadow-2xl hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 hover:shadow-3xl relative overflow-hidden text-lg"
              >
                <span className="relative z-10 flex items-center">
                  <span className="mr-2">🚀</span>
                  Request a Demo
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-teal-500 to-blue-500 opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
              </a>
              
              <a
                href="#features"
                className="group border-2 border-white text-white font-bold py-4 px-8 rounded-xl hover:bg-white hover:text-teal-600 transition-all duration-300 transform hover:scale-105 relative overflow-hidden text-lg"
              >
                <span className="relative z-10 flex items-center">
                  <span className="mr-2">📚</span>
                  Learn More
                </span>
                <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </a>
            </div>

            {/* Trust Indicators */}
            <div 
              data-animate
              id="trust-indicators"
              className={`mt-16 flex flex-wrap justify-center items-center gap-8 text-blue-200 transform transition-all duration-1000 ${
                isVisible['trust-indicators'] ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
              }`}
            >
              <div className="flex items-center">
                <span className="text-2xl mr-2">🔒</span>
                <span>Secure & Private</span>
              </div>
              <div className="flex items-center">
                <span className="text-2xl mr-2">⚡</span>
                <span>Real-time Insights</span>
              </div>
              <div className="flex items-center">
                <span className="text-2xl mr-2">📊</span>
                <span>Automated Reports</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
