import { PrismaClient } from "../generated/prisma/client.js";
import { PrismaNeon } from "@prisma/adapter-neon";
import { neonConfig } from "@neondatabase/serverless";
import ws from "ws";

const connectionString =
  process.env.NEON_DATABASE_URL ?? process.env.DATABASE_URL;

if (!connectionString) {
  throw new Error("NEON_DATABASE_URL (or DATABASE_URL) is required for seed.");
}

neonConfig.webSocketConstructor = ws;
const adapter = new PrismaNeon({ connectionString });
const prisma = new PrismaClient({ adapter });

const main = async () => {
  const adminEmail = "admin@example.com";

  const existingAdmin = await prisma.user.findUnique({
    where: { email: adminEmail },
  });

  if (!existingAdmin) {
    await prisma.user.create({
      data: {
        email: adminEmail,
        role: "ADMIN",
      },
    });
    console.log("Created admin user");
  }

  const productSeeds = [
    {
      name: "Color and feeling",
      slug: "color-and-feeling",
      description: "Children explore how colors express feelings.",
      priceCents: 1800,
      currency: "usd",
      metadata: { published: true },
    },
    {
      name: "Story-making",
      slug: "story-making",
      description: "Gentle storytelling with drawing and collage.",
      priceCents: 2200,
      currency: "usd",
      metadata: { published: true },
    },
  ];

  for (const seed of productSeeds) {
    await prisma.product.upsert({
      where: { slug: seed.slug },
      update: {},
      create: seed,
    });
  }

  const products = await prisma.product.findMany({
    where: { slug: { in: productSeeds.map((seed) => seed.slug) } },
  });

  const productMap = new Map(products.map((product) => [product.slug, product]));

  const courseSeeds = [
    {
      productSlug: "color-and-feeling",
      title: "Color and feeling",
      slug: "color-and-feeling",
      summary: "A calm course that helps children name feelings through color.",
      outcome: "Builds emotional expression and gentle confidence.",
      ageRange: "Ages 4-6",
      lessons: [
        {
          title: "Warm and cool colors",
          slug: "warm-and-cool-colors",
          content: "Notice warm and cool colors around you and choose a few.",
          sortOrder: 1,
        },
        {
          title: "Color and mood",
          slug: "color-and-mood",
          content: "Pick colors that match a feeling and make a simple page.",
          sortOrder: 2,
        },
        {
          title: "Sharing your palette",
          slug: "sharing-your-palette",
          content: "Tell a guardian why you chose each color.",
          sortOrder: 3,
        },
      ],
    },
    {
      productSlug: "story-making",
      title: "Story-making",
      slug: "story-making",
      summary: "Simple storytelling with drawing and collage.",
      outcome: "Strengthens imagination and confident sharing.",
      ageRange: "Ages 7-9",
      lessons: [
        {
          title: "Meet your character",
          slug: "meet-your-character",
          content: "Draw a character and choose one favorite detail.",
          sortOrder: 1,
        },
        {
          title: "A calm beginning",
          slug: "a-calm-beginning",
          content: "Create a first scene with a clear, quiet setting.",
          sortOrder: 2,
        },
        {
          title: "Share your story",
          slug: "share-your-story",
          content: "Tell your story in three short sentences.",
          sortOrder: 3,
        },
      ],
    },
  ];

  for (const seed of courseSeeds) {
    const product = productMap.get(seed.productSlug);

    if (!product) {
      continue;
    }

    const existingCourse = await prisma.course.findUnique({
      where: { slug: seed.slug },
    });

    const course =
      existingCourse ??
      (await prisma.course.create({
        data: {
          productId: product.id,
          title: seed.title,
          slug: seed.slug,
          summary: seed.summary,
          outcome: seed.outcome,
          ageRange: seed.ageRange,
        },
      }));

    for (const lesson of seed.lessons) {
      const existingLesson = await prisma.lesson.findUnique({
        where: {
          courseId_slug: {
            courseId: course.id,
            slug: lesson.slug,
          },
        },
      });

      if (!existingLesson) {
        await prisma.lesson.create({
          data: {
            courseId: course.id,
            title: lesson.title,
            slug: lesson.slug,
            content: lesson.content,
            sortOrder: lesson.sortOrder,
          },
        });
      }
    }
  }

  console.log("Seeded products, courses, and lessons");
};

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
