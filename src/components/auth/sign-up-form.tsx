"use client";

import { useState, type FormEvent } from "react";
import { CircleAlert, LoaderCircle, UserPlus } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authClient } from "@/lib/auth-client";
import { getAuthErrorMessage } from "@/lib/auth-messages";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function SignUpForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName) {
      setError("Veuillez saisir votre nom.");
      return;
    }

    if (!emailPattern.test(trimmedEmail)) {
      setError("Veuillez saisir une adresse e-mail valide.");
      return;
    }

    if (password.length < 8) {
      setError("Le mot de passe doit contenir au moins 8 caractères.");
      return;
    }

    setError(null);
    setIsSubmitting(true);

    try {
      const { error: authError } = await authClient.signUp.email({
        name: trimmedName,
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
        <Label htmlFor="signup-name">Nom</Label>
        <Input
          id="signup-name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder="Ex. Awa Diop"
          required
          disabled={isSubmitting}
          value={name}
          onChange={(event) => setName(event.target.value)}
          className="h-11 rounded-xl bg-background px-3.5 text-base md:text-base"
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="signup-email">Email</Label>
        <Input
          id="signup-email"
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
        <Label htmlFor="signup-password">Mot de passe</Label>
        <Input
          id="signup-password"
          name="password"
          type="password"
          autoComplete="new-password"
          placeholder="8 caractères minimum"
          required
          minLength={8}
          disabled={isSubmitting}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="h-11 rounded-xl bg-background px-3.5 text-base md:text-base"
        />
        <p className="text-xs leading-relaxed text-muted-foreground">
          Utilisez au moins 8 caractères.
        </p>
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
            Création du compte...
          </>
        ) : (
          <>
            Créer mon compte
            <UserPlus aria-hidden="true" />
          </>
        )}
      </Button>
    </form>
  );
}
