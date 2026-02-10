import { NextResponse } from "next/server";
import Stripe from "stripe";
import prisma from "app/lib/prisma";

export const runtime = "nodejs";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY ?? "", {
  apiVersion: "2024-06-20",
});

export const POST = async (req: Request) => {
  const signature = req.headers.get("stripe-signature");

  if (!signature) {
    return NextResponse.json({ error: "Missing signature" }, { status: 400 });
  }

  let event: Stripe.Event;

  try {
    const rawBody = await req.arrayBuffer();
    event = stripe.webhooks.constructEvent(
      Buffer.from(rawBody),
      signature,
      process.env.STRIPE_WEBHOOK_SECRET ?? ""
    );
  } catch (error) {
    console.error("Stripe webhook signature error", error);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    try {
      const session = await stripe.checkout.sessions.retrieve(
        event.data.object.id,
        {
          expand: ["line_items"],
        }
      );

      const userId = session.client_reference_id ?? undefined;
      const productId = session.metadata?.productId;

      if (!userId || !productId) {
        return NextResponse.json({ error: "Missing metadata" }, { status: 400 });
      }

      const product = await prisma.product.findUnique({
        where: { id: productId },
      });

      if (!product) {
        return NextResponse.json({ error: "Product not found" }, { status: 404 });
      }

      const totalCents = product.priceCents;

      await prisma.$transaction(async (tx) => {
        const existingOrder = await tx.order.findFirst({
          where: { stripeId: session.id },
        });

        const order =
          existingOrder ??
          (await tx.order.create({
            data: {
              userId,
              totalCents,
              currency: product.currency,
              stripeId: session.id,
              status: "PAID",
            },
          }));

        if (!existingOrder) {
          await tx.orderItem.create({
            data: {
              orderId: order.id,
              productId: product.id,
              quantity: 1,
              unitPriceCents: product.priceCents,
              totalCents: product.priceCents,
            },
          });

          const earnedPoints = Math.floor(product.priceCents / 100);

          await tx.userPoint.create({
            data: {
              userId,
              points: earnedPoints,
              reason: "purchase",
              metadata: { orderId: order.id, productId: product.id },
            },
          });

          await tx.user.update({
            where: { id: userId },
            data: {
              points: {
                increment: earnedPoints,
              },
            },
          });
        } else if (order.status !== "PAID") {
          await tx.order.update({
            where: { id: order.id },
            data: { status: "PAID" },
          });
        }

        await tx.entitlement.upsert({
          where: {
            userId_productId: {
              userId,
              productId: product.id,
            },
          },
          update: {},
          create: {
            userId,
            productId: product.id,
          },
        });
      });
    } catch (error) {
      console.error("Stripe webhook handling error", error);
      return NextResponse.json({ error: "Webhook error" }, { status: 500 });
    }
  }

  return NextResponse.json({ received: true });
};
