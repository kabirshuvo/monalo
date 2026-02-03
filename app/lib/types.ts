import { Prisma } from "../../generated/prisma/client";

// Centralized Prisma payload helpers for shared UI types.
export type EntitlementWithProduct = Prisma.EntitlementGetPayload<{
  include: { product: true };
}>;
export type OrderWithItemsAndProducts = Prisma.OrderGetPayload<{
  include: { items: { include: { product: true } } };
}>;
export type UserPointsSelect = Prisma.UserGetPayload<{
  select: { points: true; email: true; name: true };
}>;
