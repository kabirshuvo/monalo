"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";

type Status = "idle" | "loading" | "success" | "error";

type FormState = {
  title: string;
  slug: string;
  description: string;
  price: string;
  currency: string;
  published: boolean;
};

const productSchema = z.object({
  title: z.string().min(1, "Title is required"),
  slug: z.string().min(1, "Slug is required"),
  description: z.string().optional(),
  price: z.number().positive("Price must be greater than 0"),
  currency: z.string().min(1, "Currency is required"),
  published: z.boolean(),
});

const initialState: FormState = {
  title: "",
  slug: "",
  description: "",
  price: "",
  currency: "USD",
  published: false,
};

export default function AdminProductForm() {
  const router = useRouter();
  const [form, setForm] = useState<FormState>(initialState);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const parsed = useMemo(() => {
    const priceNumber = Number.parseFloat(form.price);

    return productSchema.safeParse({
      title: form.title.trim(),
      slug: form.slug.trim(),
      description: form.description.trim() || undefined,
      price: Number.isNaN(priceNumber) ? 0 : priceNumber,
      currency: form.currency.trim(),
      published: form.published,
    });
  }, [form]);

  const isValid = parsed.success;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!parsed.success) {
      setStatus("error");
      setErrorMessage(parsed.error.issues[0]?.message ?? "Invalid form data");
      return;
    }

    setStatus("loading");

    try {
      const priceCents = Math.round(parsed.data.price * 100);

      const res = await fetch("/api/admin/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: parsed.data.title,
          slug: parsed.data.slug,
          description: parsed.data.description,
          priceCents,
          currency: parsed.data.currency.toLowerCase(),
          published: parsed.data.published,
        }),
      });

      if (!res.ok) {
        throw new Error("Request failed");
      }

      setStatus("success");
      setForm(initialState);
      router.refresh();
    } catch (error) {
      console.error(error);
      setStatus("error");
      setErrorMessage("Failed to save product");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="product-title">Title</Label>
          <Input
            id="product-title"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Course name"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="product-slug">Slug</Label>
          <Input
            id="product-slug"
            name="slug"
            value={form.slug}
            onChange={handleChange}
            placeholder="intro-to-art"
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="product-description">Description</Label>
        <Textarea
          id="product-description"
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Short summary for guardians."
        />
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <div className="space-y-2">
          <Label htmlFor="product-price">Price</Label>
          <Input
            id="product-price"
            name="price"
            value={form.price}
            onChange={handleChange}
            placeholder="19.99"
            type="number"
            min="0"
            step="0.01"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="product-currency">Currency</Label>
          <Select
            id="product-currency"
            name="currency"
            value={form.currency}
            onChange={handleChange}
          >
            <option value="USD">USD</option>
            <option value="EUR">EUR</option>
            <option value="GBP">GBP</option>
          </Select>
        </div>
        <div className="flex items-center gap-2 pt-7">
          <input
            id="product-published"
            name="published"
            type="checkbox"
            checked={form.published}
            onChange={handleChange}
            className="h-4 w-4 rounded border-slate-300"
          />
          <Label htmlFor="product-published">Published</Label>
        </div>
      </div>

      {errorMessage && <p className="text-sm text-red-600">{errorMessage}</p>}

      <Button type="submit" disabled={!isValid || status === "loading"}>
        {status === "loading" ? "Saving..." : "Create product"}
      </Button>
    </form>
  );
}
