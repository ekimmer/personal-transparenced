import { Link } from "react-router-dom";
import offerImage1 from "../../../../assets/images/offer_image_1.png";
import offerImage2 from "../../../../assets/images/offer_image_2.png";
import offerImage3 from "../../../../assets/images/offer_image_3.png";
import offerImage4 from "../../../../assets/images/offer_image_4.png";

export default function OfferSection() {
  const offerImages = [offerImage1, offerImage2, offerImage3, offerImage4];

  const features = [
    {
      title: "HealthCards",
      description: "Catch and resolve student issues before they impact learning outcomes",
      link: "/product/healthcards",
    },
    {
      title: "Smart Notifications",
      description: "Address urgent items with one-click actions and celebrate student wins along the way",
      link: "/product/notifications",
    },
    {
      title: "Automated Billing",
      description: "Streamline tutor payments and family invoicing in one seamless system",
      link: "/product/billing",
    },
    {
      title: "Centralized Scheduling",
      description: "Effortlessly coordinate sessions across your entire tutoring team",
      link: "/product/scheduling",
    },
  ];

  return (
    <section className="relative z-10 py-12 px-6 sm:py-16 sm:px-8 md:py-20 md:px-12 bg-[#2D5671] min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* Header Section - Top Left */}
        <div className="mb-6 sm:mb-10 md:mb-14">
          <div className="text-xs sm:text-sm uppercase tracking-wide text-[#E6F1F8] font-medium mb-3 sm:mb-4">
            WHAT WE OFFER
          </div>
          <h2 className="text-1xl sm:text-1xl md:text-3xl lg:text-4xl font-bold text-white leading-tight max-w-4xl">
            Track. Manage. Grow.
            <br />
            All in one place.
          </h2>
        </div>

        {/* Feature Cards Grid - 2x2 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-16 md:gap-16">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-transparent rounded-3xl shadow-lg flex flex-col"
            >
              {/* Image */}
              <div className={`h-full overflow-hidden rounded-t-3xl border-b-2 border-gray-400 ${index === 2 ? 'flex items-end bg-white' : 'relative'}`}>
                <img 
                  src={offerImages[index]} 
                  alt={feature.title}
                  className="w-full object-cover"
                  style={index === 2 ? { 
                    objectPosition: 'bottom',
                    height: '120%',
                    width: '100%',
                    alignSelf: 'flex-end',
                  } : {
                    height: '100%'
                  }}
                />
              </div>
              <div className="p-6 bg-white rounded-b-3xl">
                {/* Title */}
                <h3 className="text-xl sm:text-2xl font-bold text-[#0A2C43] mb-3 sm:mb-4">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-[#0A2C43] text-sm sm:text-base mb-4 sm:mb-6 flex-grow">
                  {feature.description}
                </p>

                {/* Learn more link */}
                <Link
                  to={feature.link}
                  className="text-[#0A2C43] text-sm sm:text-base underline inline-block"
                >
                  Learn more
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

