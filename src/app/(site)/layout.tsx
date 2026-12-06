import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { SupportButton } from "@/components/layout/support-button";
import { WelcomeOffer } from "@/components/leads/welcome-offer";
import { JsonLd } from "@/components/seo/json-ld";
import { organizationSchema, websiteSchema } from "@/lib/schema";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={[organizationSchema(), websiteSchema()]} />
      <Header />
      <main>{children}</main>
      <Footer />
      <SupportButton />
      <WelcomeOffer />
    </>
  );
}
