"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";

export type CourseFormProduct = {
  id: string;
  name: string;
};

type Status = "idle" | "loading" | "success" | "error";

type FormState = {
  productId: string;
  title: string;
  slug: string;
  summary: string;
  outcome: string;
  ageRange: string;
};

const courseSchema = z.object({
  productId: z.string().min(1, "Product is required"),
  title: z.string().min(1, "Title is required"),
  slug: z.string().min(1, "Slug is required"),
  summary: z.string().optional(),
  outcome: z.string().optional(),
  ageRange: z.string().optional(),
});

const initialState: FormState = {
  productId: "",
  title: "",
  slug: "",
  summary: "",
  outcome: "",
  ageRange: "",
};

export default function AdminCourseForm({ products }: { products: CourseFormProduct[] }) {
  const router = useRouter();
  const [form, setForm] = useState<FormState>(initialState);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const parsed = useMemo(() => {
    return courseSchema.safeParse({
      productId: form.productId.trim(),
      title: form.title.trim(),
      slug: form.slug.trim(),
      summary: form.summary.trim() || undefined,
      outcome: form.outcome.trim() || undefined,
      ageRange: form.ageRange.trim() || undefined,
    });
  }, [form]);

  const isValid = parsed.success;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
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
      const res = await fetch("/api/admin/courses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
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
      setErrorMessage("Failed to save course");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="course-product">Product</Label>
        <Select
          id="course-product"
          name="productId"
          value={form.productId}
          onChange={handleChange}
        >
          <option value="">Select a product</option>
          {products.map((product) => (
            <option key={product.id} value={product.id}>
              {product.name}
            </option>
          ))}
        </Select>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="course-title">Title</Label>
          <Input
            id="course-title"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Course title"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="course-slug">Slug</Label>
          <Input
            id="course-slug"
            name="slug"
            value={form.slug}
            onChange={handleChange}
            placeholder="color-and-feeling"
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="course-summary">Summary</Label>
        <Textarea
          id="course-summary"
          name="summary"
          value={form.summary}
          onChange={handleChange}
          placeholder="One-paragraph overview."
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="course-outcome">Learning outcome</Label>
        <Textarea
          id="course-outcome"
          name="outcome"
          value={form.outcome}
          onChange={handleChange}
          placeholder="What children will learn."
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="course-age">Age range</Label>
        <Input
          id="course-age"
          name="ageRange"
          value={form.ageRange}
          onChange={handleChange}
          placeholder="Ages 7-9"
        />
      </div>

      {errorMessage && <p className="text-sm text-red-600">{errorMessage}</p>}

      <Button type="submit" disabled={!isValid || status === "loading"}>
        {status === "loading" ? "Saving..." : "Create course"}
      </Button>
    </form>
  );
}
