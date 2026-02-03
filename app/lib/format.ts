/**
 * Format an amount in cents into a localized currency string.
 */
export const formatCurrency = (
  cents: number | null | undefined,
  currency = "USD"
): string => {
  const safeCents = typeof cents === "number" ? cents : 0;
  const amount = safeCents / 100;

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
  }).format(amount);
};

/**
 * Format a date input into a locale date string (YYYY-MM-DD style).
 */
export const formatDateISO = (dateInput?: string | Date | null): string => {
  if (!dateInput) {
    return "";
  }

  const date = typeof dateInput === "string" ? new Date(dateInput) : dateInput;
  return date.toLocaleDateString();
};

/**
 * Format a date input into a locale date-time string.
 */
export const formatDateTimeISO = (dateInput?: string | Date | null): string => {
  if (!dateInput) {
    return "";
  }

  const date = typeof dateInput === "string" ? new Date(dateInput) : dateInput;
  return date.toLocaleString();
};
