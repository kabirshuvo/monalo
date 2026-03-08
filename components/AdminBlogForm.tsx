"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { z } from "zod";
import Button from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type Status = "idle" | "loading" | "success" | "error";

type FormState = {
  title: string;
  slug: string;
  content: string;
  published: boolean;
};

const blogSchema = z.object({
  title: z.string().min(1, "Title is required"),
  slug: z.string().min(1, "Slug is required"),
  content: z.string().optional(),
  published: z.boolean(),
});

const initialState: FormState = {
  title: "",
  slug: "",
  content: "",
  published: false,
};

function slugFromTitle(title: string) {
  return title
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "");
}

export default function AdminBlogForm() {
  const router = useRouter();
  const [form, setForm] = useState<FormState>(initialState);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const parsed = useMemo(
    () =>
      blogSchema.safeParse({
        title: form.title.trim(),
        slug: form.slug.trim(),
        content: form.content.trim() || undefined,
        published: form.published,
      }),
    [form]
  );

  const isValid = parsed.success;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setForm((prev) => {
      const next = {
        ...prev,
        [name]: type === "checkbox" ? checked : value,
      };
      if (name === "title" && !prev.slug) {
        next.slug = slugFromTitle(next.title);
      }
      return next;
    });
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
      const res = await fetch("/api/admin/blog-posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: parsed.data.title,
          slug: parsed.data.slug,
          content: parsed.data.content || null,
          published: parsed.data.published,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error ?? "Request failed");
      }

      setStatus("success");
      setForm(initialState);
      router.refresh();
    } catch (error) {
      console.error(error);
      setStatus("error");
      setErrorMessage(error instanceof Error ? error.message : "Failed to save");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="blog-title">Title</Label>
          <Input
            id="blog-title"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Article title"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="blog-slug">Slug</Label>
          <Input
            id="blog-slug"
            name="slug"
            value={form.slug}
            onChange={handleChange}
            placeholder="article-title"
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="blog-content">Content</Label>
        <Textarea
          id="blog-content"
          name="content"
          value={form.content}
          onChange={handleChange}
          placeholder="Write your post here…"
          rows={8}
          className="min-h-[12rem]"
        />
      </div>

      <div className="flex items-center gap-2">
        <input
          id="blog-published"
          name="published"
          type="checkbox"
          checked={form.published}
          onChange={handleChange}
          className="h-4 w-4 rounded border-slate-300"
        />
        <Label htmlFor="blog-published">Published</Label>
      </div>

      {errorMessage && (
        <p className="text-sm text-red-600">{errorMessage}</p>
      )}

      <Button type="submit" disabled={!isValid || status === "loading"}>
        {status === "loading" ? "Saving…" : "Create post"}
      </Button>
    </form>
  );
}
