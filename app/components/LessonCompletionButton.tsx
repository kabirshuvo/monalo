"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

type LessonCompletionButtonProps = {
  lessonId: string;
  initialCompleted: boolean;
};

type Status = "idle" | "loading" | "error";

export default function LessonCompletionButton({
  lessonId,
  initialCompleted,
}: LessonCompletionButtonProps) {
  const router = useRouter();
  const [completed, setCompleted] = useState(initialCompleted);
  const [status, setStatus] = useState<Status>("idle");

  const handleComplete = async () => {
    if (completed || status === "loading") {
      return;
    }

    setStatus("loading");

    try {
      const res = await fetch(`/api/lessons/${lessonId}/complete`, {
        method: "POST",
      });

      if (!res.ok) {
        throw new Error("Request failed");
      }

      setCompleted(true);
      setStatus("idle");
      router.refresh();
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  if (completed) {
    return (
      <Button type="button" variant="secondary" disabled>
        Completed
      </Button>
    );
  }

  return (
    <div className="flex flex-col items-start gap-2">
      <Button type="button" onClick={handleComplete} disabled={status === "loading"}>
        {status === "loading" ? "Saving..." : "Mark complete"}
      </Button>
      {status === "error" && (
        <p className="text-sm text-red-600">Please try again.</p>
      )}
    </div>
  );
}
