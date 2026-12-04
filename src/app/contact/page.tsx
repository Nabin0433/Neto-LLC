import { pageMetadata } from "@/lib/metadata";
import { DetailIntro } from "@/components/ui/DetailIntro";
import { Contact } from "@/components/sections/Contact";
export const metadata = pageMetadata(
  "Start a Conversation | Neto LLC",
  "/contact",
);
export default function ContactPage() {
  return (
    <main id="main" className="detail-page">
      <DetailIntro
        label="EVERY POSSIBILITY STARTS SOMEWHERE"
        title="Start with a conversation."
        description="Talk to us about technology, digital marketing, the Neto Group platform or a new partnership."
      />
      <Contact />
    </main>
  );
}
