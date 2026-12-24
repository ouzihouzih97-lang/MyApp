"use client";

import { useState, type FormEvent } from "react";
import { CircleAlert, LoaderCircle, LogIn } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authClient } from "@/lib/auth-client";
import { getAuthErrorMessage } from "@/lib/auth-messages";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function SignInForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    const trimmedEmail = email.trim();

    if (!emailPattern.test(trimmedEmail)) {
      setError("Veuillez saisir une adresse e-mail valide.");
      return;
    }

    if (!password) {
      setError("Veuillez saisir votre mot de passe.");
      return;
    }

    setError(null);
    setIsSubmitting(true);

    try {
      const { error: authError } = await authClient.signIn.email({
        email: trimmedEmail,
        password,
      });

      if (authError) {
        setError(getAuthErrorMessage(authError.code));
        return;
      }

      window.location.replace("/dashboard");
    } catch {
      setError(
        "Impossible de joindre le serveur. Vérifiez votre connexion puis réessayez.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      {error ? (
        <p
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-destructive/25 bg-destructive/10 px-3.5 py-2.5 text-sm leading-snug text-destructive"
        >
          <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      ) : null}

      <div className="flex flex-col gap-2">
        <Label htmlFor="signin-email">Email</Label>
        <Input
          id="signin-email"
          name="email"
          type="email"
          inputMode="email"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          placeholder="vous@exemple.com"
          required
          disabled={isSubmitting}
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="h-11 rounded-xl bg-background px-3.5 text-base md:text-base"
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="signin-password">Mot de passe</Label>
        <Input
          id="signin-password"
          name="password"
          type="password"
          autoComplete="current-password"
          placeholder="Votre mot de passe"
          required
          disabled={isSubmitting}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="h-11 rounded-xl bg-background px-3.5 text-base md:text-base"
        />
      </div>

      <Button
        type="submit"
        size="lg"
        disabled={isSubmitting}
        className="mt-1 h-11 w-full gap-2 rounded-full px-5 text-sm font-semibold shadow-lg shadow-primary/20"
      >
        {isSubmitting ? (
          <>
            <LoaderCircle
              className="motion-safe:animate-spin"
              aria-hidden="true"
            />
            Connexion...
          </>
        ) : (
          <>
            Se connecter
            <LogIn aria-hidden="true" />
          </>
        )}
      </Button>
    </form>
  );
}
