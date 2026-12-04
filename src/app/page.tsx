import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Ecosystem } from "@/components/sections/Ecosystem";
import { AppShowcase } from "@/components/sections/AppShowcase";
import { Capabilities } from "@/components/sections/Capabilities";
import { Portfolio } from "@/components/sections/Portfolio";
import { WorkGateway } from "@/components/sections/WorkGateway";
import { Vision } from "@/components/sections/Vision";
import { Contact } from "@/components/sections/Contact";
export default function Home() {
  return (
    <main id="main">
      <Hero />
      <About />
      <Ecosystem />
      <AppShowcase />
      <Capabilities />
      <Portfolio />
      <WorkGateway />
      <Vision />
      <Contact />
    </main>
  );
}
