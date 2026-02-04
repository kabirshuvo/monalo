export type Entitlement = {
  productId: string;
  active: boolean;
};

export function deriveEntitlements(): Entitlement[] {
  return [];
}
