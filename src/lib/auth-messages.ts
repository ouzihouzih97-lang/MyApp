const authErrorMessages: Record<string, string> = {
  INVALID_EMAIL_OR_PASSWORD: "Adresse e-mail ou mot de passe incorrect.",
  INVALID_PASSWORD: "Adresse e-mail ou mot de passe incorrect.",
  USER_NOT_FOUND: "Adresse e-mail ou mot de passe incorrect.",
  USER_ALREADY_EXISTS: "Un compte existe déjà avec cette adresse e-mail.",
  USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL:
    "Un compte existe déjà avec cette adresse e-mail.",
  INVALID_EMAIL: "L'adresse e-mail saisie n'est pas valide.",
  PASSWORD_TOO_SHORT: "Le mot de passe doit contenir au moins 8 caractères.",
  PASSWORD_TOO_LONG: "Le mot de passe est trop long.",
  VALIDATION_ERROR: "Veuillez vérifier les informations saisies.",
  TOO_MANY_REQUESTS:
    "Trop de tentatives. Veuillez patienter quelques instants avant de réessayer.",
  ACCESS_DENIED: "La connexion avec Google a été annulée.",
  ACCOUNT_NOT_LINKED:
    "Un compte existe déjà avec cette adresse e-mail. Connectez-vous avec votre mot de passe.",
  EMAIL_NOT_FOUND:
    "Aucune adresse e-mail n'a pu être récupérée depuis votre compte Google.",
  EMAIL_NOT_VERIFIED: "Votre adresse e-mail Google n'est pas vérifiée.",
  STATE_MISMATCH: "La session de connexion a expiré. Veuillez réessayer.",
  STATE_NOT_FOUND: "La session de connexion a expiré. Veuillez réessayer.",
  INVALID_CALLBACK_REQUEST:
    "La session de connexion a expiré. Veuillez réessayer.",
  NO_CODE: "La connexion avec Google a échoué. Veuillez réessayer.",
  INVALID_CODE: "La connexion avec Google a échoué. Veuillez réessayer.",
  OAUTH_PROVIDER_NOT_FOUND:
    "La connexion avec Google n'est pas disponible pour le moment.",
  PROVIDER_NOT_FOUND:
    "La connexion avec Google n'est pas disponible pour le moment.",
};

export function getAuthErrorMessage(code?: string) {
  const normalizedCode = code?.toUpperCase();

  if (normalizedCode && authErrorMessages[normalizedCode]) {
    return authErrorMessages[normalizedCode];
  }

  return "Une erreur est survenue. Veuillez réessayer.";
}
