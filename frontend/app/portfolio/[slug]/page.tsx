import ProjectDetailClient from "@/components/portfolio/ProjectDetailClient";
import { getProjectBySlug } from "@/data/projects";
import { fetchProjectFromPayload } from "@/lib/payload";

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

