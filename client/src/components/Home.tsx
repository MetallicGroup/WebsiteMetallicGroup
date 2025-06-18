import Header from "./Header";
import Hero from "./Hero";
import MetalFencing from "./MetalFencing";
import MissionStatement from "./MissionStatement";
import Partnerships from "./Partnerships";
import MetalRoofing from "./MetalRoofing";
import TablaClick from "./TablaClick";
import Statistics from "./Statistics";
import ProfessionalServices from "./ProfessionalServices";
import Testimonials from "./Testimonials";
import ButtonDemo from "./ButtonDemo";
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
      <TablaClick />
      <Statistics />
      <ProfessionalServices />
      <ButtonDemo />
      <Testimonials />
      <Footer />
    </div>
  );
}
