"use client";

import { useState } from "react";
import Button from "@/components/ui/button";

type PurchaseButtonProps = {
  productId: string;
  successPath?: string;
  cancelPath?: string;
  /** Button label when idle (e.g. "Enroll with Stripe" or "Purchase with care") */
  label?: string;
};

type Status = "idle" | "loading" | "error";

export default function PurchaseButton({
  productId,
  successPath = "/dashboard?status=success",
  cancelPath,
  label = "Enroll with Stripe",
}: PurchaseButtonProps) {
  const [status, setStatus] = useState<Status>("idle");

  const handleCheckout = async () => {
    if (status === "loading") {
      return;
    }

    setStatus("loading");

    try {
      const origin = window.location.origin;
      const successUrl = `${origin}${successPath}`;
      const cancelUrl = `${origin}${cancelPath ?? window.location.pathname}`;

      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId, successUrl, cancelUrl }),
      });

      if (!res.ok) {
        throw new Error("Checkout failed");
      }

      const data = (await res.json()) as { url?: string };

      if (!data.url) {
        throw new Error("Missing checkout url");
      }

      window.location.href = data.url;
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  return (
    <div className="flex flex-col items-start gap-2">
      <Button onClick={handleCheckout} disabled={status === "loading"}>
        {status === "loading" ? "Taking you to checkout…" : label}
      </Button>
      {status === "error" && (
        <p className="text-sm text-slate-600">
          We couldn't complete that. Please check your connection and try again.
        </p>
      )}
    </div>
  );
}
