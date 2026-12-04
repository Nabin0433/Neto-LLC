import { pageMetadata } from "@/lib/metadata";
import { DetailIntro } from "@/components/ui/DetailIntro";
import { AppShowcase } from "@/components/sections/AppShowcase";
export const metadata = pageMetadata(
  "Digital Products | Neto LLC",
  "/products",
);
export default function ProductsPage() {
  return (
    <main id="main" className="detail-page">
      <DetailIntro
        label="A WORLD WITHIN REACH"
        title="Opportunity, connected."
        description="Explore the Neto Group mobile platform through official product imagery, with education, travel, visa assistance and referrals brought into one ecosystem."
      />
      <AppShowcase />
    </main>
  );
}
