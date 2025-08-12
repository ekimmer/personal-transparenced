// src/pages/Home.jsx
import { useEffect } from "react";

export default function Home() {
  // Optional: smooth scroll behavior
  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
  }, []);

  return (
    <div className="font-sans text-gray-800 select-none">
      {/* Hero Section */}
      <section className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-teal-500 to-indigo-600 text-white px-6 text-center relative overflow-hidden">
        <h1 className="text-4xl md:text-6xl font-bold mb-20 drop-shadow-lg">
          <span className="italic">Transparenc</span>
          <span className="text-orange-500">Ed</span>
        </h1>
        <h1 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg">
          Transparency in Tutoring, Delivered.
        </h1>
        <p className="text-lg md:text-xl max-w-2xl mb-8 drop-shadow-sm">
          Real-time insights into session quality, student progress, and tutor
          performance—without extra admin work.
        </p>
        <div className="flex gap-4 z-10">
          <a href="#features" className="bg-white text-teal-600 font-semibold py-3 px-6 rounded-lg shadow hover:bg-gray-100 transition">
            Learn More
          </a>
          <a href="#contact" className="bg-teal-700 font-semibold py-3 px-6 rounded-lg shadow hover:bg-teal-800 transition">
            Request a Demo
          </a>
        </div>
      </section>

      {/* Problem / Solution */}
      <section className="py-32 bg-white" id="features">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-bold mb-4">
              The Challenge for Tutoring Companies
            </h2>
            <ul className="list-disc list-inside space-y-2">
              <li>Inconsistent feedback collection</li>
              <li>Hard to track holistic student growth</li>
              <li>No early warning for inactive relationships</li>
              <li>Time-consuming progress reports</li>
            </ul>
          </div>
          <div>
            <h2 className="text-3xl font-bold mb-4">
              The TransparencEd Solution
            </h2>
            <ul className="list-disc list-inside space-y-2">
              <li>Automated biweekly surveys</li>
              <li>Admin & tutor engagement dashboards</li>
              <li>Monthly PDF growth reports</li>
              <li>Inactivity alerts for quick action</li>
            </ul>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-32 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-12">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Collect", desc: "Surveys from tutors, students, parents" },
              { title: "Analyze", desc: "Real-time engagement & outcome metrics" },
              { title: "Report", desc: "Automated, branded PDF reports" },
            ].map((step, i) => (
              <div
                key={i}
                className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
              >
                <div className="text-4xl font-bold text-teal-500 mb-4">
                  {i + 1}
                </div>
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-gray-600">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Highlights */}
      <section className="py-32 bg-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-12">Platform Highlights</h2>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              "Automated Surveys",
              "Holistic Metrics",
              "Performance Tracking",
              "Scalable Reports",
            ].map((feature, i) => (
              <div
                key={i}
                className="bg-gray-50 p-6 rounded-xl shadow hover:shadow-lg transition"
              >
                <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center mb-4">
                  📊
                </div>
                <h3 className="font-semibold">{feature}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-32 bg-gradient-to-br from-teal-500 to-indigo-600 text-white text-center" id="contact">
        <h2 className="text-3xl font-bold mb-6">
          Ready to Make Every Tutoring Session Count?
        </h2>
        <p className="mb-8">
          Start tracking student outcomes and tutor performance effortlessly.
        </p>
        <a
          href="mailto:info@transparenced.com"
          className="bg-white text-teal-600 font-semibold py-3 px-6 rounded-lg shadow hover:bg-gray-100 transition"
        >
          Request a Demo
        </a>
      </section>
    </div>
  );
}
