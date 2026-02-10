"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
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

type LessonRow = {
  id: string;
  title: string;
  slug: string;
  content: string | null;
  sortOrder: number;
  course: { title: string } | null;
};

type RowStatus = "idle" | "saving" | "error" | "success";

type LessonRowEditorProps = {
  lesson: LessonRow;
};

function LessonRowEditor({ lesson }: LessonRowEditorProps) {
  const [form, setForm] = useState({
    title: lesson.title,
    slug: lesson.slug,
    content: lesson.content ?? "",
    sortOrder: lesson.sortOrder.toString(),
  });
  const [status, setStatus] = useState<RowStatus>("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSave = async () => {
    setStatus("saving");

    try {
      const res = await fetch(`/api/admin/lessons/${lesson.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: form.title,
          slug: form.slug,
          content: form.content,
          sortOrder: Number.parseInt(form.sortOrder, 10),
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
      <TableCell>
        <p className="text-xs text-slate-500">{lesson.course?.title ?? "No course"}</p>
        <Input name="title" value={form.title} onChange={handleChange} />
      </TableCell>
      <TableCell className="space-y-2">
        <Label className="text-xs text-slate-500">Slug</Label>
        <Input name="slug" value={form.slug} onChange={handleChange} />
      </TableCell>
      <TableCell className="space-y-2">
        <Label className="text-xs text-slate-500">Content</Label>
        <Textarea name="content" value={form.content} onChange={handleChange} />
      </TableCell>
      <TableCell className="space-y-2">
        <Label className="text-xs text-slate-500">Sort order</Label>
        <Input name="sortOrder" value={form.sortOrder} onChange={handleChange} />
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

export default function AdminLessonsTable({ lessons }: { lessons: LessonRow[] }) {
  if (!lessons.length) {
    return <p className="text-sm text-slate-600">No lessons yet.</p>;
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Lesson</TableHead>
          <TableHead>Slug</TableHead>
          <TableHead>Content</TableHead>
          <TableHead>Sort order</TableHead>
          <TableHead>Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {lessons.map((lesson) => (
          <LessonRowEditor key={lesson.id} lesson={lesson} />
        ))}
      </TableBody>
    </Table>
  );
}
