import type { Metadata } from "next";
import { LogIn } from "lucide-react";

import { AuthPage } from "@/components/auth/auth-page";
import { GoogleAuthSection } from "@/components/auth/google-auth-section";
import { SignInForm } from "@/components/auth/sign-in-form";

export const metadata: Metadata = {
  title: "Connexion — MyApp",
  description:
    "Connectez-vous à votre compte MyApp pour retrouver votre activité et vos outils de gestion.",
};

export default function SignInPage() {
  return (
    <AuthPage
      badge="Connexion"
      badgeIcon={LogIn}
      title="Connectez-vous à votre compte"
      description="Retrouvez votre activité et vos outils de gestion en quelques secondes."
      footerText="Pas encore de compte ?"
      footerLinkLabel="Créer un compte"
      footerLinkHref="/inscription"
    >
      <div className="flex flex-col gap-5">
        <GoogleAuthSection errorCallbackURL="/connexion" />
        <SignInForm />
      </div>
    </AuthPage>
  );
}
