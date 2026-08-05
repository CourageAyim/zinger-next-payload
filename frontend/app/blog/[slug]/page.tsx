import BlogDetailClient from "@/components/blog/BlogDetailClient";
import { getPostBySlug } from "@/data/posts";
import { fetchPostFromPayload } from "@/lib/payload";
import { notFound } from "next/navigation";

export default async function PostDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const remote = await fetchPostFromPayload(slug || "");
  const post = remote ?? getPostBySlug(slug || "");

  if (!post) {
    notFound();
  }

  return <BlogDetailClient post={post} />;
}
