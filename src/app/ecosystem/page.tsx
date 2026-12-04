import { pageMetadata } from "@/lib/metadata";
import { DetailIntro } from "@/components/ui/DetailIntro";
import { Ecosystem } from "@/components/sections/Ecosystem";
import { Capabilities } from "@/components/sections/Capabilities";
export const metadata = pageMetadata("Our Ventures | Neto LLC", "/ecosystem");
export default function EcosystemPage() {
  return (
    <main id="main" className="detail-page">
      <DetailIntro
        label="EXPLORE OUR WORLDS"
        title="Connected by possibility."
        description="Meet Neto Tech, Neto Digital and the Neto Group App. Three distinct areas of expertise, moving toward one shared vision."
      />
      <Ecosystem />
      <Capabilities />
    </main>
  );
}
