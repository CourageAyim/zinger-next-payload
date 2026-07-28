import ProjectDetailClient from "@/components/portfolio/ProjectDetailClient";
import { getProjectBySlug } from "@/data/projects";

async function fetchProjectFromPayload(slug: string) {
  const payloadUrl = process.env.PAYLOAD_URL;
  if (!payloadUrl) return null;
  try {
    const res = await fetch(`${payloadUrl}/api/projects?where[slug][equals]=${encodeURIComponent(slug)}&limit=1`, { cache: "no-store" });
    if (!res.ok) return null;
    const json = await res.json();
    return Array.isArray(json?.docs) && json.docs.length > 0 ? json.docs[0] : null;
  } catch (e) {
    return null;
  }
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const remote = await fetchProjectFromPayload(slug || "");
  const project = remote ?? getProjectBySlug(slug || "");

  if (!project) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-muted">
        <div className="text-center">
          <h1 className="mb-4 text-4xl font-bold">404</h1>
          <p className="mb-4 text-xl text-muted-foreground">Oops! Page not found</p>
          <a href="/" className="text-primary underline hover:text-primary/90">Return to Home</a>
        </div>
      </div>
    );
  }

  return <ProjectDetailClient project={project} />;
}

