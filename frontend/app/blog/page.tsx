import BlogListClient from "@/components/blog/BlogListClient";
import { POSTS } from "@/data/posts";
import { fetchPostsFromPayload } from "@/lib/payload";

export default async function BlogPage() {
  const remote = await fetchPostsFromPayload();
  const posts = Array.isArray(remote) && remote.length > 0 ? remote : POSTS;

  return <BlogListClient posts={posts} />;
}
