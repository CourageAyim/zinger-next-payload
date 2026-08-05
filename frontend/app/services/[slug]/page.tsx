import ServiceDetailClient from "@/components/services/ServiceDetailClient";
import { getServiceBySlug, SERVICES } from "@/data/services";
import { getProjectsByService } from "@/data/projects";
import { fetchServiceFromPayload } from "@/lib/payload";
import { notFound } from "next/navigation";

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const remote = await fetchServiceFromPayload(slug || "");
  const service = remote ?? getServiceBySlug(slug || "");

  if (!service) {
    notFound();
  }

  const others = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 4);
  const relatedProjects = getProjectsByService(service.slug).slice(0, 3);

  return <ServiceDetailClient service={service} relatedProjects={relatedProjects} otherServices={others} />;
}

