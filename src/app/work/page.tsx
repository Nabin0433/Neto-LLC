import { pageMetadata } from "@/lib/metadata";
import { DetailIntro } from "@/components/ui/DetailIntro";
import { Portfolio } from "@/components/sections/Portfolio";
export const metadata = pageMetadata("Our Work | Neto LLC", "/work");
export default function WorkPage() {
  return (
    <main id="main" className="detail-page">
      <DetailIntro
        label="IDEAS INTO IMPACT"
        title="A look at what we’re building."
        description="Explore Neto’s own mobile platform and business websites. A direct view of the products and services within our group."
      />
      <Portfolio />
    </main>
  );
}
