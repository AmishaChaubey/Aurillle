import HeroSection from "./HeroSection";

import VisionMission from "./VisionMission";
import WhyChooseUs from "./WhyChooseUs";
import ExperienceTrust from "./ExperienceTrust";
import CTASection from "./CTASection.jsx";
import Founder from "./Founder.jsx";

const AboutPage = () => {
  return (
    <div className="min-h-screen bg-[#3B1C59] overflow-hidden font-sans mt-20" >
      <HeroSection />
    <Founder/>
      <VisionMission />
      <WhyChooseUs />
      {/* <ExperienceTrust /> */}
      {/* <CTASection /> */}
    </div>
  );
};

export default AboutPage;
