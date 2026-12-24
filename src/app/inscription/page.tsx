import type { Metadata } from "next";
import { UserPlus } from "lucide-react";

import { AuthPage } from "@/components/auth/auth-page";
import { GoogleAuthSection } from "@/components/auth/google-auth-section";
import { SignUpForm } from "@/components/auth/sign-up-form";

export const metadata: Metadata = {
  title: "Inscription — MyApp",
  description:
    "Créez votre compte MyApp pour gérer votre commerce depuis votre téléphone.",
};

export default function SignUpPage() {
  return (
    <AuthPage
      badge="Inscription"
      badgeIcon={UserPlus}
      title="Créez votre compte"
      description="Renseignez vos informations pour commencer à utiliser MyApp."
      footerText="Vous avez déjà un compte ?"
      footerLinkLabel="Se connecter"
      footerLinkHref="/connexion"
    >
      <div className="flex flex-col gap-5">
        <GoogleAuthSection errorCallbackURL="/inscription" />
        <SignUpForm />
      </div>
    </AuthPage>
  );
}
