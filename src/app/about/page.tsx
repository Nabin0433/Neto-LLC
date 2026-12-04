import { pageMetadata } from "@/lib/metadata";
import { DetailIntro } from "@/components/ui/DetailIntro";
import { About } from "@/components/sections/About";
import { Vision } from "@/components/sections/Vision";
export const metadata = pageMetadata("Our Purpose | Neto LLC", "/about");
export default function AboutPage() {
  return (
    <main id="main" className="detail-page">
      <DetailIntro
        label="THE THINKING BEHIND THE UNIVERSE"
        title="Better, together."
        description="Neto brings complementary expertise into one connected ecosystem: technology to build, creativity to grow, and digital products to connect."
      />
      <About />
      <Vision />
    </main>
  );
}
