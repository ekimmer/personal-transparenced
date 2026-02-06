import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import BackgroundGraph from "./BackgroundGraph";

export default function Graph() {
  // Calculator state
  const [customers, setCustomers] = useState(12);
  const [hourlyRate, setHourlyRate] = useState(120);
  const [tutors, setTutors] = useState(8);
  const [timeManaging, setTimeManaging] = useState(12); // hours weekly

  // Calculate 5-year ROI based on inputs
  const year5Value = useMemo(() => {
    // Simplified calculation for 5-year ROI
    // Assumptions:
    // - Average sessions per customer per week: 2
    // - Weeks per year: 52
    // - Annual revenue = customers * hourlyRate * sessionsPerWeek * 52
    // - 5-year cumulative with growth and efficiency gains
    const sessionsPerWeekPerCustomer = 2;
    const weeklyRevenue = customers * hourlyRate * sessionsPerWeekPerCustomer;
    const annualRevenue = weeklyRevenue * 52;
    
    // Time savings efficiency multiplier (more time saved = more growth potential)
    const efficiencyMultiplier = 1 + (timeManaging / 40) * 0.5; // Up to 50% boost
    
    // Scale factor based on number of tutors (more tutors = more scalability)
    const scaleMultiplier = 1 + (tutors / 10) * 0.3; // Up to 30% boost
    
    // Calculate 5-year cumulative with compound growth
    // Year 1: base
    // Years 2-5: compound growth of ~15% per year with efficiency gains
    let cumulativeRevenue = annualRevenue;
    let yearRevenue = annualRevenue;
    for (let year = 2; year <= 5; year++) {
      yearRevenue = yearRevenue * 1.15 * efficiencyMultiplier * scaleMultiplier;
      cumulativeRevenue += yearRevenue;
    }
    
    return Math.round(cumulativeRevenue * 0.3); // 30% of revenue as profit/ROI estimate
  }, [customers, hourlyRate, tutors, timeManaging]);

  return (
    <section className="relative z-10 py-4 px-4 min-h-[100vh] flex items-start">
      {/* Background Graph */}
      <BackgroundGraph year5value={year5Value} />
      
      {/* Content Layer - Text Box in Top Left */}
      <div className="relative z-10 w-full">
        <div className="ml-16 px-4 py-4 w-full max-w-[70vw] sm:max-w-md md:max-w-lg lg:max-w-2xl xl:max-w-3xl bg-[#F5FBFF] rounded-lg mb-4 sm:mb-6">
          {/* Label */}
          <div className="text-[9px] sm:text-[10px] md:text-xs uppercase tracking-wide text-[#62879F] font-bold mb-1 sm:mb-1.5 md:mb-2">
            WHAT WE CAN DO
          </div>

          {/* Headline */}
          <h1 className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-bold leading-tight text-gray-900 mb-2 sm:mb-2 md:mb-3 lg:mb-3">
            With a little nudge,<br />
            scale your tutoring impact.
          </h1>

          {/* Body Paragraph */}
          <p className="text-[11px] sm:text-xs md:text-sm lg:text-base xl:text-lg text-gray-700 leading-relaxed mb-2 sm:mb-2 md:mb-3 lg:mb-3">
            With TransparencEd, view performance trends and act on them, so your tutoring business can keep growing while your workload stays light.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-2 sm:gap-2.5 md:gap-3">
            <Link
              to="/company/contact"
              className="px-5 py-2.5 sm:px-6 sm:py-3 md:px-7 md:py-3.5 lg:px-8 lg:py-4 rounded-full text-xs sm:text-sm md:text-base font-semibold text-center transition hover:opacity-90 bg-[#2287AF] text-[#F5FBFF]"
            >
              Request a demo
            </Link>
            <Link
              to="/product/overview"
              className="px-5 py-2.5 sm:px-6 sm:py-3 md:px-7 md:py-3.5 lg:px-8 lg:py-4 rounded-full text-xs sm:text-sm md:text-base font-semibold text-center border-2 transition hover:opacity-80 border-[#2287AF] text-[#2287AF] bg-[#F5FBFF]"
            >
              Learn more
            </Link>
          </div>
        </div>

        {/* Growth Calculator */}
        <div className="ml-25 px-4 py-4 w-full max-w-[35vw] sm:max-w-sm md:max-w-sm lg:max-w-md xl:max-w-md bg-[#658EA9] rounded-lg">
          <h2 className="text-sm sm:text-base md:text-lg font-semibold text-white mb-4 sm:mb-5">
            Calculate your growth
          </h2>
          
          <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-4 sm:mb-5">
            {/* CUSTOMERS */}
            <div>
              <label className="block text-[10px] sm:text-xs uppercase tracking-wide text-white mb-1.5 sm:mb-2">
                CUSTOMERS
              </label>
              <input
                type="number"
                value={customers}
                onChange={(e) => setCustomers(Number(e.target.value) || 0)}
                className="w-full px-3 py-2 sm:px-4 sm:py-2.5 rounded-md bg-white text-gray-900 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#2287AF]"
                placeholder="12 customers"
              />
            </div>

            {/* HOURLY RATE */}
            <div>
              <label className="block text-[10px] sm:text-xs uppercase tracking-wide text-white mb-1.5 sm:mb-2">
                HOURLY RATE
              </label>
              <input
                type="number"
                value={hourlyRate}
                onChange={(e) => setHourlyRate(Number(e.target.value) || 0)}
                className="w-full px-3 py-2 sm:px-4 sm:py-2.5 rounded-md bg-white text-gray-900 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#2287AF]"
                placeholder="$ 120"
              />
            </div>

            {/* TUTORS */}
            <div>
              <label className="block text-[10px] sm:text-xs uppercase tracking-wide text-white mb-1.5 sm:mb-2">
                TUTORS
              </label>
              <input
                type="number"
                value={tutors}
                onChange={(e) => setTutors(Number(e.target.value) || 0)}
                className="w-full px-3 py-2 sm:px-4 sm:py-2.5 rounded-md bg-white text-gray-900 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#2287AF]"
                placeholder="8 tutors"
              />
            </div>

            {/* TIME MANAGING BUSINESS */}
            <div>
              <label className="block text-[10px] sm:text-xs uppercase tracking-wide text-white mb-1.5 sm:mb-2">
                TIME MANAGING BUSINESS
              </label>
              <input
                type="number"
                value={timeManaging}
                onChange={(e) => setTimeManaging(Number(e.target.value) || 0)}
                className="w-full px-3 py-2 sm:px-4 sm:py-2.5 rounded-md bg-white text-gray-900 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#2287AF]"
                placeholder="12 hours weekly"
              />
            </div>
          </div>

          {/* CALCULATE Button */}
          <button
            className="w-full px-4 py-2.5 sm:px-5 sm:py-3 rounded-md bg-transparent border-2 border-white text-white text-xs sm:text-sm font-semibold uppercase tracking-wide transition hover:bg-white hover:text-[#567E8E]"
          >
            CALCULATE
          </button>
        </div>
      </div>
    </section>
  );
}
