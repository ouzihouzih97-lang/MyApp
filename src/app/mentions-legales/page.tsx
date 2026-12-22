import type { Metadata } from "next";

import { LegalPage } from "@/components/legal/legal-page";
import { legalMentions } from "@/content/legal";

export const metadata: Metadata = {
  title: "Mentions légales — MyApp",
  description: legalMentions.metaDescription,
};

export default function MentionsLegalesPage() {
  return <LegalPage document={legalMentions} />;
}
