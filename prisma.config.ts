// NEON_DATABASE_URL is used for CLI/migrations; PRISMA_ACCELERATE_URL is for production runtime only.
import "dotenv/config";
import { defineConfig, env } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: env("NEON_DATABASE_URL"),
  },
});
