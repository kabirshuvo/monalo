"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export type ProductRow = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  priceCents: number;
  currency: string;
  metadata: { published?: boolean } | null;
};

type RowStatus = "idle" | "saving" | "error" | "success";

type ProductRowEditorProps = {
  product: ProductRow;
};

const priceToDisplay = (priceCents: number) =>
  (priceCents / 100).toFixed(2);

function ProductRowEditor({ product }: ProductRowEditorProps) {
  const [form, setForm] = useState({
    title: product.name,
    slug: product.slug,
    description: product.description ?? "",
    price: priceToDisplay(product.priceCents),
    currency: product.currency.toUpperCase(),
    published: Boolean(product.metadata?.published),
  });
  const [status, setStatus] = useState<RowStatus>("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setForm((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSave = async () => {
    setStatus("saving");

    try {
      const priceCents = Math.round(Number.parseFloat(form.price) * 100);
      const res = await fetch(`/api/admin/products/${product.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: form.title,
          slug: form.slug,
          description: form.description,
          priceCents,
          currency: form.currency.toLowerCase(),
          published: form.published,
        }),
      });

      if (!res.ok) {
        throw new Error("Request failed");
      }

      setStatus("success");
      setTimeout(() => setStatus("idle"), 1500);
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  return (
    <TableRow>
      <TableCell className="space-y-2">
        <Label className="text-xs text-slate-500">Title</Label>
        <Input name="title" value={form.title} onChange={handleChange} />
      </TableCell>
      <TableCell className="space-y-2">
        <Label className="text-xs text-slate-500">Slug</Label>
        <Input name="slug" value={form.slug} onChange={handleChange} />
      </TableCell>
      <TableCell className="space-y-2">
        <Label className="text-xs text-slate-500">Description</Label>
        <Textarea
          name="description"
          value={form.description}
          onChange={handleChange}
        />
      </TableCell>
      <TableCell className="space-y-2">
        <Label className="text-xs text-slate-500">Price</Label>
        <Input name="price" value={form.price} onChange={handleChange} />
      </TableCell>
      <TableCell className="space-y-2">
        <Label className="text-xs text-slate-500">Currency</Label>
        <Select name="currency" value={form.currency} onChange={handleChange}>
          <option value="USD">USD</option>
          <option value="EUR">EUR</option>
          <option value="GBP">GBP</option>
        </Select>
      </TableCell>
      <TableCell className="space-y-2">
        <Label className="text-xs text-slate-500">Published</Label>
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            name="published"
            checked={form.published}
            onChange={handleChange}
            className="h-4 w-4 rounded border-slate-300"
          />
          <span className="text-xs text-slate-600">
            {form.published ? "Yes" : "No"}
          </span>
        </div>
      </TableCell>
      <TableCell>
        <Button type="button" onClick={handleSave} disabled={status === "saving"}>
          {status === "saving" ? "Saving..." : "Save"}
        </Button>
        {status === "error" && (
          <p className="mt-2 text-xs text-red-600">Save failed</p>
        )}
        {status === "success" && (
          <p className="mt-2 text-xs text-emerald-600">Saved</p>
        )}
      </TableCell>
    </TableRow>
  );
}

export default function AdminProductsTable({ products }: { products: ProductRow[] }) {
  if (!products.length) {
    return <p className="text-sm text-slate-600">No products yet.</p>;
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Product</TableHead>
          <TableHead>Slug</TableHead>
          <TableHead>Description</TableHead>
          <TableHead>Price</TableHead>
          <TableHead>Currency</TableHead>
          <TableHead>Published</TableHead>
          <TableHead>Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {products.map((product) => (
          <ProductRowEditor key={product.id} product={product} />
        ))}
      </TableBody>
    </Table>
  );
}
