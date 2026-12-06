import Link from "next/link";
import { pageMetadata } from "@/lib/metadata";
import { DetailIntro } from "@/components/ui/DetailIntro";
export const metadata = pageMetadata(
  "Website Privacy | Neto LLC",
  "/privacy",
  "How the Neto LLC website handles contact inquiries and links to our connected businesses.",
);
export default function PrivacyPage() {
  return (
    <main id="main" className="detail-page">
      <DetailIntro
        label="WEBSITE PRIVACY"
        title="The information you share."
        description="This notice describes the contact form and website features on netollc.com. Our venture websites and mobile application have their own privacy information."
      />
      <div className="legal-content">
        <article>
          <h2>Contact inquiries</h2>
          <p>
            The contact form asks for your name, email address, organization,
            area of interest and message. A phone number is optional. These
            details are used to respond to your inquiry and route it to the
            relevant team.
          </p>
          <p>
            Please do not submit identity documents, payment information,
            passwords or other sensitive records through this website.
          </p>
        </article>
        <article>
          <h2>Delivery and abuse prevention</h2>
          <p>
            When contact delivery is configured, the website sends your inquiry
            through Resend to the configured Neto recipient. To limit automated
            abuse, the website uses Upstash Redis to count requests against a
            hashed identifier derived from the forwarded IP address and a
            server-side salt. The current contact rate-limit window is ten
            minutes.
          </p>
          <p>
            The website and its hosting infrastructure may process technical
            request information to operate the service. This notice does not
            specify a retention period for hosting logs or inquiry
            correspondence.
          </p>
        </article>
        <article>
          <h2>Website storage</h2>
          <p>
            The current website does not include an advertising tracker or
            analytics integration. It respects your device’s reduced-motion
            setting. External websites and app stores linked here may use their
            own cookies, storage and tracking.
          </p>
        </article>
        <article>
          <h2>Connected services</h2>
          <p>
            Study abroad applications, travel bookings, documents, payments and
            app accounts are managed through the relevant Neto service, rather
            than this corporate contact form. Refer to that service’s privacy
            information before sharing personal records.
          </p>
          <p>
            <a
              href="https://netogroup.ai/privacy-policy/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Neto Group privacy information ↗
            </a>
          </p>
        </article>
        <article>
          <h2>Questions about your information</h2>
          <p>
            Use our <Link href="/contact">contact page</Link> to identify your
            inquiry and the information you would like to discuss. If the form
            is unavailable, use the relevant venture website linked in the
            footer.
          </p>
        </article>
      </div>
    </main>
  );
}
