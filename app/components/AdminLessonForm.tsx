"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";

export type LessonFormCourse = {
  id: string;
  title: string;
};

type Status = "idle" | "loading" | "success" | "error";

type FormState = {
  courseId: string;
  title: string;
  slug: string;
  content: string;
  sortOrder: string;
};

const lessonSchema = z.object({
  courseId: z.string().min(1, "Course is required"),
  title: z.string().min(1, "Title is required"),
  slug: z.string().min(1, "Slug is required"),
  content: z.string().optional(),
  sortOrder: z.number().int().nonnegative(),
});

const initialState: FormState = {
  courseId: "",
  title: "",
  slug: "",
  content: "",
  sortOrder: "0",
};

export default function AdminLessonForm({ courses }: { courses: LessonFormCourse[] }) {
  const router = useRouter();
  const [form, setForm] = useState<FormState>(initialState);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const parsed = useMemo(() => {
    const sortOrderNumber = Number.parseInt(form.sortOrder, 10);

    return lessonSchema.safeParse({
      courseId: form.courseId.trim(),
      title: form.title.trim(),
      slug: form.slug.trim(),
      content: form.content.trim() || undefined,
      sortOrder: Number.isNaN(sortOrderNumber) ? 0 : sortOrderNumber,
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
      const res = await fetch("/api/admin/lessons", {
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
      setErrorMessage("Failed to save lesson");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="lesson-course">Course</Label>
        <Select
          id="lesson-course"
          name="courseId"
          value={form.courseId}
          onChange={handleChange}
        >
          <option value="">Select a course</option>
          {courses.map((course) => (
            <option key={course.id} value={course.id}>
              {course.title}
            </option>
          ))}
        </Select>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="lesson-title">Title</Label>
          <Input
            id="lesson-title"
            name="title"
            value={form.title}
            onChange={handleChange}
            placeholder="Lesson title"
            required
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="lesson-slug">Slug</Label>
          <Input
            id="lesson-slug"
            name="slug"
            value={form.slug}
            onChange={handleChange}
            placeholder="lesson-1"
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="lesson-content">Lesson content</Label>
        <Textarea
          id="lesson-content"
          name="content"
          value={form.content}
          onChange={handleChange}
          placeholder="Short lesson summary or instructions."
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="lesson-order">Sort order</Label>
        <Input
          id="lesson-order"
          name="sortOrder"
          value={form.sortOrder}
          onChange={handleChange}
          type="number"
          min="0"
        />
      </div>

      {errorMessage && <p className="text-sm text-red-600">{errorMessage}</p>}

      <Button type="submit" disabled={!isValid || status === "loading"}>
        {status === "loading" ? "Saving..." : "Create lesson"}
      </Button>
    </form>
  );
}
