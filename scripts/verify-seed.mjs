import { PrismaClient } from "../generated/prisma/client.js";
import { PrismaNeon } from "@prisma/adapter-neon";
import { neonConfig } from "@neondatabase/serverless";
import ws from "ws";

const connectionString =
  process.env.NEON_DATABASE_URL ?? process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("NEON_DATABASE_URL or DATABASE_URL is required");
}

neonConfig.webSocketConstructor = ws;
const adapter = new PrismaNeon({ connectionString });
const prisma = new PrismaClient({ adapter });

const run = async () => {
  const [products, courses, lessons] = await Promise.all([
    prisma.product.count(),
    prisma.course.count(),
    prisma.lesson.count(),
  ]);

  console.log({ products, courses, lessons });

  const recent = await prisma.product.findMany({
    orderBy: { createdAt: "desc" },
    take: 5,
    select: { name: true, slug: true, priceCents: true },
  });

  console.log(recent);
  await prisma.$disconnect();
};

run().catch(async (error) => {
  console.error(error);
  await prisma.$disconnect();
  process.exit(1);
});
