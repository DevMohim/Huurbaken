import { Hero } from "@/components/Hero";
import { TrustStrip } from "@/components/TrustStrip";
import { LeadFunnel } from "@/components/LeadFunnel";
import { ProcessSteps } from "@/components/ProcessSteps";
import { ComparisonSection } from "@/components/ComparisonSection";
import { AcquisitionProfile } from "@/components/AcquisitionProfile";
import { CaseStudies } from "@/components/CaseStudies";
import { FaqSection } from "@/components/FaqSection";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <TrustStrip />
      <LeadFunnel />
      <ProcessSteps />
      <ComparisonSection />
      <AcquisitionProfile />
      <CaseStudies />
      <FaqSection />
    </main>
  );
}
