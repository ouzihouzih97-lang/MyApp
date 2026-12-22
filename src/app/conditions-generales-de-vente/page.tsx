import type { Metadata } from "next";

import { LegalPage } from "@/components/legal/legal-page";
import { termsOfSale } from "@/content/legal";

export const metadata: Metadata = {
  title: "Conditions générales de vente — MyApp",
  description: termsOfSale.metaDescription,
};

export default function ConditionsGeneralesDeVentePage() {
  return <LegalPage document={termsOfSale} />;
}
