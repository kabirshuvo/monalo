import prisma from "../app/lib/prisma";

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

  const productCount = await prisma.product.count();

  if (productCount === 0) {
    await prisma.product.createMany({
      data: [
        {
          name: "Intro to TypeScript",
          slug: "intro-to-typescript",
          description: "Learn TypeScript fundamentals.",
          priceCents: 1999,
          currency: "usd",
        },
        {
          name: "Next.js App Router Bootcamp",
          slug: "nextjs-app-router-bootcamp",
          description: "Build modern apps with the App Router.",
          priceCents: 2999,
          currency: "usd",
        },
      ],
    });
    console.log("Seeded products");
  }
};

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
