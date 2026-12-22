import type { Metadata } from "next";

import { LegalPage } from "@/components/legal/legal-page";
import { privacyPolicy } from "@/content/legal";

export const metadata: Metadata = {
  title: "Politique de confidentialité — MyApp",
  description: privacyPolicy.metaDescription,
};

export default function PolitiqueDeConfidentialitePage() {
  return <LegalPage document={privacyPolicy} />;
}
