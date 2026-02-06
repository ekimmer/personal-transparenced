import { Link } from "react-router-dom";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    product: [
      { label: "Key Features", to: "/product/overview" },
      { label: "Our Users", to: "/product/people" },
      { label: "Pricing", to: "/product/pricing" }
    ],
    solutions: [
      { label: "Indie Tutors", to: "/solutions/solo-tutors" },
      { label: "Tutoring Businesses", to: "/solutions/tutoring-companies" }
    ],
    resources: [
      { label: "Blog", to: "/resources/blog" },
      { label: "Tutoring Success System", to: "/resources/tutoring-consultant-kit" }
    ],
    company: [
      { label: "About Us", to: "/company/about" }
    ]
  };

  return (
    <footer className="bg-[#D4E3ED] py-12 px-6 sm:px-8 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
          {/* Logo and Copyright - Left Side */}
          <div className="flex-shrink-0">
            <Link to="/" className="inline-block mb-4">
              <span className="text-2xl sm:text-3xl font-bold">
                <span className="text-[#0A2C43]">Transparenc</span>
                <span className="text-[#2287AF]">Ed</span>
              </span>
            </Link>
            <p className="text-sm text-[#0A2C43]">
              © {currentYear} TransparencEd
            </p>
          </div>

          {/* Navigation Columns */}
          <div className="flex-1 grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 gap-6 lg:gap-8">
            <div>
              <h3 className="text-sm font-semibold text-[#8498A5] uppercase mb-1">
                PRODUCT
              </h3>
              <ul className="space-y-1">
                {footerLinks.product.map((link, index) => (
                  <li key={index}>
                    <Link
                      to={link.to}
                      className="text-sm font-semibold text-[#0A2C43] hover:text-[#2287AF] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-[#8498A5] uppercase mb-1">
                SOLUTIONS
              </h3>
              <ul className="space-y-1">
                {footerLinks.solutions.map((link, index) => (
                  <li key={index}>
                    <Link
                      to={link.to}
                      className="text-sm font-semibold text-[#0A2C43] hover:text-[#2287AF] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-[#8498A5] uppercase mb-1">
                RESOURCES
              </h3>
              <ul className="space-y-1">
                {footerLinks.resources.map((link, index) => (
                  <li key={index}>
                    <Link
                      to={link.to}
                      className="text-sm font-semibold text-[#0A2C43] hover:text-[#2287AF] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-[#8498A5] uppercase mb-1">
                COMPANY
              </h3>
              <ul className="space-y-1">
                {footerLinks.company.map((link, index) => (
                  <li key={index}>
                    <Link
                      to={link.to}
                      className="text-sm font-semibold text-[#0A2C43] hover:text-[#2287AF] transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Contact Button - Right Side */}
          <div className="flex-shrink-0 lg:self-start">
            <Link
              to="/company/contact"
              className="px-6 py-3 bg-[#D4E3ED] border-2 border-[#567E8E] text-[#567E8E] font-medium rounded-4xl hover:bg-[#D4E8F0] transition-colors text-sm sm:text-base whitespace-nowrap inline-block"
            >
              CONTACT US
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}