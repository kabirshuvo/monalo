"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Button from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export type BlogPostRow = {
  id: string;
  title: string;
  slug: string;
  content: string | null;
  published: boolean;
};

type RowStatus = "idle" | "saving" | "deleting" | "error" | "success";

type BlogRowEditorProps = {
  post: BlogPostRow;
};

function BlogRowEditor({ post }: BlogRowEditorProps) {
  const router = useRouter();
  const [form, setForm] = useState({
    title: post.title,
    slug: post.slug,
    content: post.content ?? "",
    published: post.published,
  });
  const [status, setStatus] = useState<RowStatus>("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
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
      const res = await fetch(`/api/admin/blog-posts/${post.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: form.title.trim(),
          slug: form.slug.trim(),
          content: form.content.trim() || null,
          published: form.published,
        }),
      });

      if (!res.ok) throw new Error("Request failed");

      setStatus("success");
      router.refresh();
      setTimeout(() => setStatus("idle"), 1500);
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  const handleDelete = async () => {
    if (!confirm("Delete this post? This cannot be undone.")) return;

    setStatus("deleting");

    try {
      const res = await fetch(`/api/admin/blog-posts/${post.id}`, {
        method: "DELETE",
      });

      if (!res.ok) throw new Error("Request failed");

      router.refresh();
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  return (
    <TableRow>
      <TableCell className="align-top space-y-2">
        <Label className="text-xs text-slate-500">Title</Label>
        <Input name="title" value={form.title} onChange={handleChange} />
      </TableCell>
      <TableCell className="align-top space-y-2">
        <Label className="text-xs text-slate-500">Slug</Label>
        <Input name="slug" value={form.slug} onChange={handleChange} />
      </TableCell>
      <TableCell className="align-top space-y-2 max-w-[200px]">
        <Label className="text-xs text-slate-500">Content</Label>
        <Textarea
          name="content"
          value={form.content}
          onChange={handleChange}
          rows={3}
          className="resize-y min-h-[4rem]"
        />
      </TableCell>
      <TableCell className="align-top space-y-2">
        <Label className="text-xs text-slate-500">Published</Label>
        <div className="flex items-center gap-2 pt-2">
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
      <TableCell className="align-top space-y-2">
        <div className="flex flex-col gap-2">
          <Button
            type="button"
            variant="default"
            size="sm"
            onClick={handleSave}
            disabled={status === "saving" || status === "deleting"}
          >
            {status === "saving" ? "Saving…" : "Save"}
          </Button>
          <Button
            type="button"
            variant="destructive"
            size="sm"
            onClick={handleDelete}
            disabled={status === "saving" || status === "deleting"}
          >
            {status === "deleting" ? "Deleting…" : "Delete"}
          </Button>
        </div>
        {status === "error" && (
          <p className="text-xs text-red-600">Action failed</p>
        )}
        {status === "success" && (
          <p className="text-xs text-emerald-600">Saved</p>
        )}
      </TableCell>
    </TableRow>
  );
}

export default function AdminBlogTable({ posts }: { posts: BlogPostRow[] }) {
  if (!posts.length) {
    return <p className="text-sm text-slate-600">No blog posts yet.</p>;
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Title</TableHead>
          <TableHead>Slug</TableHead>
          <TableHead>Content</TableHead>
          <TableHead>Published</TableHead>
          <TableHead>Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {posts.map((post) => (
          <BlogRowEditor key={post.id} post={post} />
        ))}
      </TableBody>
    </Table>
  );
}
