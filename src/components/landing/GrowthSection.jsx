import { Link } from "react-router-dom";

export default function GrowthSection() {
  return (
    <section className="relative z-10 py-12 px-6 sm:py-16 sm:px-8 md:py-20 md:px-12 bg-[#F5FBFF]">
      <div className="max-w-7xl mx-auto">
        <div className="rounded-lg p-2 sm:p-4 md:p-6">
          {/* Subtitle */}
          <div className="text-xs sm:text-sm uppercase tracking-wide text-gray-400 font-medium mb-3 sm:mb-4">
            WHAT WE CAN CREATE TOGETHER
          </div>

          {/* Main Title */}
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 sm:mb-6">
            Ready to grow with TransparencEd?
          </h2>

          {/* Description */}
          <p className="text-gray-600 text-sm sm:text-base md:text-lg mb-6 sm:mb-8 max-w-3xl">
            Managing tutors, tracking progress, and juggling schedules can quickly become overwhelming. Our all-in-one dashboard turns session data into clear, real-time insights—so you can support your team, spot what's working, and grow your business without the busywork.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
            <Link
              to="/contact"
              className="px-6 py-3 sm:px-8 sm:py-4 bg-[#2287AF] hover:bg-teal-700 text-white font-medium rounded-4xl text-center transition-colors"
            >
              Request a demo
            </Link>
            <Link
              to="/about"
              className="px-6 py-3 sm:px-8 sm:py-4 bg-white border-2 border-[#2287AF] text-[#2287AF] hover:bg-teal-50 font-medium rounded-4xl text-center transition-colors"
            >
              Learn more
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

