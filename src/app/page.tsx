import { About } from "@/components/sections/About";
import { Audience } from "@/components/sections/Audience";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";
import { Services } from "@/components/sections/Services";
import { WhyUs } from "@/components/sections/WhyUs";
import { Works } from "@/components/sections/Works";

export default function HomePage() {
  return (
    <>
      <main id="main" className="flex-1">
        <Hero />
        <About />
        <Services />
        <Process />
        <Works />
        <Audience />
        <WhyUs />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
