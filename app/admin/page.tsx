import { getServerSession } from "next-auth/next";
import { authOptions } from "app/api/auth/[...nextauth]/route";
import prisma from "app/lib/prisma";
import AdminProductForm from "@/components/AdminProductForm";
import AdminCourseForm from "@/components/AdminCourseForm";
import AdminLessonForm from "@/components/AdminLessonForm";
import AdminBlogForm from "@/components/AdminBlogForm";
import AdminProductsTable, {
  type ProductRow,
} from "@/components/AdminProductsTable";
import AdminCoursesTable from "@/components/AdminCoursesTable";
import AdminLessonsTable from "@/components/AdminLessonsTable";
import AdminBlogTable, { type BlogPostRow } from "@/components/AdminBlogTable";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default async function AdminPage() {
  const session = await getServerSession(authOptions);

  if (!session || session.user.role !== "ADMIN") {
    return (
      <main className="mx-auto max-w-3xl px-6 py-16">
        <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-red-800">
          <h1 className="text-2xl font-semibold">Forbidden — admin only</h1>
          <p className="mt-2 text-sm">
            You do not have access to this page.
          </p>
        </div>
      </main>
    );
  }

  const [products, courses, lessons, blogPosts] = await Promise.all([
    prisma.product.findMany({
      orderBy: { createdAt: "desc" },
    }),
    prisma.course.findMany({
      orderBy: { createdAt: "desc" },
      include: { product: true },
    }),
    prisma.lesson.findMany({
      orderBy: [{ courseId: "asc" }, { sortOrder: "asc" }],
      include: { course: true },
    }),
    prisma.blogPost.findMany({
      orderBy: { createdAt: "desc" },
    }),
  ]);

  const blogPostRows: BlogPostRow[] = blogPosts.map((post) => ({
    id: post.id,
    title: post.title,
    slug: post.slug,
    content: post.content,
    published: post.published,
  }));

  const productRows: ProductRow[] = products.map((product) => {
    const metadata =
      product.metadata && typeof product.metadata === "object" && !Array.isArray(product.metadata)
        ? (product.metadata as { published?: boolean })
        : null;

    return {
      id: product.id,
      name: product.name,
      slug: product.slug,
      description: product.description ?? null,
      priceCents: product.priceCents,
      currency: product.currency,
      metadata: metadata ? { published: Boolean(metadata.published) } : null,
    };
  });

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-6 py-12">
      <header className="space-y-2">
        <h1 className="text-3xl font-semibold">Admin</h1>
        <p className="text-sm text-slate-600">
          Create and manage products, courses, and lessons.
        </p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Create a product</CardTitle>
          <CardDescription>
            Add a new product to the catalog so guardians can enroll.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AdminProductForm />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Edit products</CardTitle>
          <CardDescription>
            Update pricing and publication status.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AdminProductsTable products={productRows} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Create a course</CardTitle>
          <CardDescription>
            Link each course to a product for access control.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AdminCourseForm products={products} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Edit courses</CardTitle>
          <CardDescription>
            Keep course summaries and outcomes clear for guardians.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AdminCoursesTable courses={courses} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Create lessons</CardTitle>
          <CardDescription>
            Add calm, step-by-step lessons for each course.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AdminLessonForm courses={courses} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Edit lessons</CardTitle>
          <CardDescription>
            Adjust lesson content and ordering.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AdminLessonsTable lessons={lessons} />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Create blog post</CardTitle>
          <CardDescription>
            Add a new story or reflection for the blog.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AdminBlogForm />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Edit blog posts</CardTitle>
          <CardDescription>
            Update or delete blog posts.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AdminBlogTable posts={blogPostRows} />
        </CardContent>
      </Card>
    </main>
  );
}
