import { Link } from "react-router-dom";
import elev8_tutor from "../../../../assets/images/elev8_tutor.png";

export default function CustomersSection() {
  const testimonials = [
    {
      title: "Elev8 Tutoring",
      quote: "TransparencEd helped us understand where issues were arising in our tutoring sessions. Thanks to the HealthCards, we were able to mitigate problems down the road.",
      caseStudyLink: "/resources/case-studies/elev8"
    },
    {
      title: "Elev8 Tutoring",
      quote: "TransparencEd helped us understand where issues were arising in our tutoring sessions. Thanks to the HealthCards, we were able to mitigate problems down the road.",
      caseStudyLink: "/resources/case-studies/elev8"
    },
    {
      title: "Elev8 Tutoring",
      quote: "TransparencEd helped us understand where issues were arising in our tutoring sessions. Thanks to the HealthCards, we were able to mitigate problems down the road.",
      caseStudyLink: "/resources/case-studies/elev8"
    }
  ];

  const backgrounds = [
    'bg-[#F2F7FE]',
    'bg-[#FDFEFF]',
    'bg-[#F8F8F8]',
  ]

  return (
    <section className="relative z-10 py-12 px-6 sm:py-16 sm:px-8 md:py-20 md:px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="mb-8 sm:mb-12 md:mb-16">
          <div className="text-xs sm:text-sm uppercase tracking-wide text-gray-400 font-medium mb-3 sm:mb-4">
            WHAT OUR CUSTOMERS HAVE SAID
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">
            See how tutors are scaling their impact
          </h2>
        </div>

        {/* Testimonial Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`${index===0 ? backgrounds[0] : index===1 ? backgrounds[1] : backgrounds[2]} rounded-xl shadow-sm p-6 sm:p-8 flex flex-col
              border-2 border-gray-200`}
            >
              {/* Logo */}
              <div className="mb-6 flex items-center justify-center">
                <img 
                  src={elev8_tutor} 
                  alt="Elev8 Tutoring Logo" 
                  className="h-20 w-auto object-contain"
                />
              </div>

              {/* Testimonial Title */}
              <h3 className="text-lg sm:text-lg font-bold text-[#0A2C43] mb-4 text-center">
                {testimonial.title}
              </h3>

              {/* Testimonial Quote */}
              <p className="text-gray-600 text-sm sm:text-base mb-6 flex-grow w-[75%] mx-auto text-center">
                "{testimonial.quote}"
              </p>

              {/* Case Study Button */}
              <Link
                to={testimonial.caseStudyLink}
                className="px-4 py-2 sm:px-6 sm:py-3 border-2 border-[#567E8E] text-gray-500 hover:border-gray-400 hover:text-gray-600 font-medium rounded-4xl text-center transition-colors text-sm sm:text-base w-[70%] mx-auto"
              >
                Read case study &gt;
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

