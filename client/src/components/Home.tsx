import Header from "./Header";
import Hero from "./Hero";
import FenceParallax from "./FenceParallax";
import MetalFencing from "./MetalFencing";
import MissionStatement from "./MissionStatement";
import Partnerships from "./Partnerships";
import MetalRoofing from "./MetalRoofing";
import TablaClick from "./TablaClick";
import Statistics from "./Statistics";
import ProfessionalServices from "./ProfessionalServices";
import Testimonials from "./Testimonials";
import OwnerStatement from "./OwnerStatement";
import Footer from "./Footer";

export default function Home() {
  return (
    <div className="bg-mg-black text-white">
      <Header />
      <Hero />
      <FenceParallax />
      <MetalFencing />
      <MissionStatement />
      <Partnerships />
      <MetalRoofing />
      <TablaClick />
      <Statistics />
      <ProfessionalServices />
      <Testimonials />
      <OwnerStatement />
      <Footer />
    </div>
  );
}
