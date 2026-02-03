// Server-only Prisma client. Do not import this file into client components.
import { PrismaClient } from "../../generated/prisma/client";

const isProduction = process.env.NODE_ENV === "production";

declare global {
  // eslint-disable-next-line no-var
  var prisma: PrismaClient | undefined;
}

const prismaClient = () => {
  if (isProduction && process.env.PRISMA_ACCELERATE_URL) {
    return new PrismaClient({
      // @ts-expect-error Prisma Accelerate option may not be typed in all versions.
      accelerateUrl: process.env.PRISMA_ACCELERATE_URL,
    });
  }

  return new PrismaClient();
};

const prisma = global.prisma ?? prismaClient();

if (!isProduction) {
  global.prisma = prisma;
}

export default prisma;
