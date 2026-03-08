/**
 * Required environment variables for production.
 * Used by health check and optionally at startup.
 * Database: either DATABASE_URL or NEON_DATABASE_URL must be set.
 */
export const REQUIRED_ENV_KEYS = [
  "NEXTAUTH_URL",
  "NEXTAUTH_SECRET",
  "STRIPE_SECRET_KEY",
  "STRIPE_WEBHOOK_SECRET",
] as const;

export type EnvValidationResult = {
  ok: boolean;
  missing: string[];
};

function hasValue(key: string): boolean {
  const value = process.env[key];
  return value !== undefined && typeof value === "string" && value.trim() !== "";
}

/**
 * Validates that required environment variables are set and non-empty.
 * Database: at least one of DATABASE_URL or NEON_DATABASE_URL must be set.
 * Does not validate format or connectivity.
 */
export function validateEnv(): EnvValidationResult {
  const missing: string[] = [];

  for (const key of REQUIRED_ENV_KEYS) {
    if (!hasValue(key)) missing.push(key);
  }

  const hasDb =
    hasValue("DATABASE_URL") || hasValue("NEON_DATABASE_URL");
  if (!hasDb) {
    missing.push("DATABASE_URL or NEON_DATABASE_URL");
  }

  return {
    ok: missing.length === 0,
    missing,
  };
}
