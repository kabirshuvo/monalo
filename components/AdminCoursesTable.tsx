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

type CourseRow = {
  id: string;
  title: string;
  slug: string;
  summary: string | null;
  outcome: string | null;
  ageRange: string | null;
  product: { name: string } | null;
};

type RowStatus = "idle" | "saving" | "error" | "success";

type CourseRowEditorProps = {
  course: CourseRow;
};

function CourseRowEditor({ course }: CourseRowEditorProps) {
  const [form, setForm] = useState({
    title: course.title,
    slug: course.slug,
    summary: course.summary ?? "",
    outcome: course.outcome ?? "",
    ageRange: course.ageRange ?? "",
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
      const res = await fetch(`/api/admin/courses/${course.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: form.title,
          slug: form.slug,
          summary: form.summary,
          outcome: form.outcome,
          ageRange: form.ageRange,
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
        <p className="text-xs text-slate-500">{course.product?.name ?? "No product"}</p>
        <Input name="title" value={form.title} onChange={handleChange} />
      </TableCell>
      <TableCell className="space-y-2">
        <Label className="text-xs text-slate-500">Slug</Label>
        <Input name="slug" value={form.slug} onChange={handleChange} />
      </TableCell>
      <TableCell className="space-y-2">
        <Label className="text-xs text-slate-500">Summary</Label>
        <Textarea name="summary" value={form.summary} onChange={handleChange} />
      </TableCell>
      <TableCell className="space-y-2">
        <Label className="text-xs text-slate-500">Outcome</Label>
        <Textarea name="outcome" value={form.outcome} onChange={handleChange} />
      </TableCell>
      <TableCell className="space-y-2">
        <Label className="text-xs text-slate-500">Age range</Label>
        <Input name="ageRange" value={form.ageRange} onChange={handleChange} />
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

export default function AdminCoursesTable({ courses }: { courses: CourseRow[] }) {
  if (!courses.length) {
    return <p className="text-sm text-slate-600">No courses yet.</p>;
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Course</TableHead>
          <TableHead>Slug</TableHead>
          <TableHead>Summary</TableHead>
          <TableHead>Outcome</TableHead>
          <TableHead>Age range</TableHead>
          <TableHead>Actions</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {courses.map((course) => (
          <CourseRowEditor key={course.id} course={course} />
        ))}
      </TableBody>
    </Table>
  );
}
