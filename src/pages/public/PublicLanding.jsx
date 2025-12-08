import GraphSection from "../../components/landing/GraphSection";
import OfferSection from "../../components/landing/OfferSection";
import GrowthSection from "../../components/landing/GrowthSection";
import CustomersSection from "../../components/landing/CustomersSection";
import Footer from "../../components/landing/Footer";

export default function PublicLanding() {
  return (
    <>
      <style>{`
        html {
          scroll-behavior: smooth;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
      <div className="font-sans min-h-screen select-none bg-white relative overflow-hidden">
        {/* Hero Section with Background GraphSection */}
        <GraphSection />

        {/* Additional Sections */}
        <OfferSection />
        <GrowthSection />
        <CustomersSection />
        <Footer />
    </div>
    </>
  );
}
