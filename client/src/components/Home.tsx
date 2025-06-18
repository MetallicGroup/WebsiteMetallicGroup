import Header from "./Header";
import Hero from "./Hero";
import MetalFencing from "./MetalFencing";
import MissionStatement from "./MissionStatement";
import Partnerships from "./Partnerships";
import MetalRoofing from "./MetalRoofing";
import Statistics from "./Statistics";
import ProfessionalServices from "./ProfessionalServices";
import Testimonials from "./Testimonials";
import Footer from "./Footer";

export default function Home() {
  return (
    <div className="bg-mg-black text-white">
      <Header />
      <Hero />
      <MetalFencing />
      <MissionStatement />
      <Partnerships />
      <MetalRoofing />
      <Statistics />
      <ProfessionalServices />
      <Testimonials />
      <Footer />
    </div>
  );
}
