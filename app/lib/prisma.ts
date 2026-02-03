// Server-only Prisma client. Do not import this file into client components.
import { PrismaClient } from "../../generated/prisma/client";

const isProduction = process.env.NODE_ENV === "production";

declare global {
  // eslint-disable-next-line no-var
  var prisma: PrismaClient | undefined;
}

const prismaClient = () => {
  const databaseUrl = process.env.DATABASE_URL ?? process.env.NEON_DATABASE_URL;
  const options = {} as {
    datasources?: { db?: { url: string } };
    accelerateUrl?: string;
  };

  if (isProduction && process.env.PRISMA_ACCELERATE_URL) {
    options.accelerateUrl = process.env.PRISMA_ACCELERATE_URL;
  }

  if (databaseUrl) {
    options.datasources = { db: { url: databaseUrl } };
  }

  return Object.keys(options).length > 0
    ? new PrismaClient(options as never)
    : new PrismaClient();
};

const prisma = global.prisma ?? prismaClient();

if (!isProduction) {
  global.prisma = prisma;
}

export default prisma;
