import { ValuesSection } from "../about/values-section";
import { CtaSection } from "../home/cta-section";
import { SiteFooter } from "../home/site-footer";
import { SiteHeader } from "../home/site-header";
import { ServicesHeroSection } from "./services-hero-section";
import { ServicesListSection } from "./services-list-section";

type ServicesPageProps = {
  currentPath?: string;
};

export function ServicesPage({ currentPath = "/servicios" }: ServicesPageProps) {
  return (
    <div className="min-h-screen overflow-hidden bg-[#f8fbff]">
      <SiteHeader currentPath={currentPath} />
      <main>
        <ServicesHeroSection />
        <ServicesListSection />
        <ValuesSection title="¿Por qué elegirnos?" />
        <CtaSection />
      </main>
      <SiteFooter />
    </div>
  );
}
