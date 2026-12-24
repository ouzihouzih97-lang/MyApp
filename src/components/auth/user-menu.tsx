"use client";

import { useState } from "react";
import { CircleAlert, LoaderCircle, LogOut } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { authClient } from "@/lib/auth-client";
import { getAuthErrorMessage } from "@/lib/auth-messages";

export type UserMenuUser = {
  name: string;
  email: string;
  image?: string | null;
};

type UserMenuProps = {
  user: UserMenuUser;
};

function getInitials(name: string, email: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);

  if (parts.length >= 2) {
    const first = Array.from(parts[0])[0] ?? "";
    const last = Array.from(parts[parts.length - 1])[0] ?? "";
    return `${first}${last}`.toUpperCase();
  }

  if (parts.length === 1) {
    return Array.from(parts[0]).slice(0, 2).join("").toUpperCase();
  }

  return Array.from(email.trim()).slice(0, 2).join("").toUpperCase() || "?";
}

export function UserMenu({ user }: UserMenuProps) {
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const displayName = user.name.trim() || "Utilisateur";
  const email = user.email.trim();
  const image = user.image?.trim();
  const initials = getInitials(user.name, user.email);

  async function handleSignOut() {
    if (isSigningOut) {
      return;
    }

    setError(null);
    setIsSigningOut(true);

    try {
      const { error: authError } = await authClient.signOut();

      if (authError) {
        setError(getAuthErrorMessage(authError.code));
        setIsSigningOut(false);
        return;
      }

      window.location.replace("/");
    } catch {
      setError(
        "Impossible de joindre le serveur. Vérifiez votre connexion puis réessayez.",
      );
      setIsSigningOut(false);
    }
  }

  return (
    <DropdownMenu
      onOpenChange={(open) => {
        if (open) {
          setError(null);
        }
      }}
    >
      <DropdownMenuTrigger
        render={
          <Button
            type="button"
            variant="ghost"
            size="icon-lg"
            className="size-10 rounded-full p-0"
            aria-label={`Ouvrir le menu utilisateur de ${displayName}`}
          />
        }
      >
        <Avatar className="size-9" aria-hidden="true">
          {image ? (
            <AvatarImage src={image} alt="" referrerPolicy="no-referrer" />
          ) : null}
          <AvatarFallback className="bg-brand/10 text-xs font-semibold text-brand-ink dark:bg-brand/35">
            {initials}
          </AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={8}
        className="w-72 max-w-[calc(100vw-2rem)] rounded-xl p-1.5 shadow-lg shadow-brand/10"
      >
        <div className="flex flex-col gap-0.5 px-2 py-2">
          <p className="truncate text-sm font-semibold text-foreground">
            {displayName}
          </p>
          <p className="truncate text-xs text-muted-foreground">{email}</p>
        </div>

        <DropdownMenuSeparator />

        <DropdownMenuItem
          variant="destructive"
          disabled={isSigningOut}
          closeOnClick={false}
          onClick={handleSignOut}
          className="gap-2 rounded-lg px-2 py-2 text-sm font-medium"
        >
          {isSigningOut ? (
            <LoaderCircle
              className="size-4 motion-safe:animate-spin"
              aria-hidden="true"
            />
          ) : (
            <LogOut className="size-4" aria-hidden="true" />
          )}
          {isSigningOut ? "Déconnexion..." : "Se déconnecter"}
        </DropdownMenuItem>

        {error ? (
          <p
            role="alert"
            className="mx-1 mt-1 flex items-start gap-1.5 rounded-lg bg-destructive/10 px-2 py-1.5 text-xs leading-snug text-destructive"
          >
            <CircleAlert
              className="mt-0.5 size-3.5 shrink-0"
              aria-hidden="true"
            />
            <span>{error}</span>
          </p>
        ) : null}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
