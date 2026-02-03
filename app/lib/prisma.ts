// Server-only Prisma client. Do not import this file into client components.
import { PrismaClient } from "../../generated/prisma/client";
import { PrismaNeon } from "@prisma/adapter-neon";
import { neonConfig } from "@neondatabase/serverless";
import ws from "ws";

const isProduction = process.env.NODE_ENV === "production";

declare global {
  // eslint-disable-next-line no-var
  var prisma: PrismaClient | undefined;
}

const prismaClient = () => {
  if (isProduction && process.env.PRISMA_ACCELERATE_URL) {
    return new PrismaClient({
      accelerateUrl: process.env.PRISMA_ACCELERATE_URL,
    });
  }

  const connectionString =
    process.env.NEON_DATABASE_URL ?? process.env.DATABASE_URL;

  if (!connectionString) {
    throw new Error(
      "NEON_DATABASE_URL (or DATABASE_URL) is required for Prisma client initialization."
    );
  }

  neonConfig.webSocketConstructor = ws;
  const adapter = new PrismaNeon({ connectionString });

  return new PrismaClient({ adapter });
};

const prisma = global.prisma ?? prismaClient();

if (!isProduction) {
  global.prisma = prisma;
}

export default prisma;
