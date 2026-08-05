import ServicesListClient from "@/components/services/ServicesListClient";
import { SERVICES } from "@/data/services";
import { fetchServicesFromPayload } from "@/lib/payload";

export default async function ServicesPage() {
  const remote = await fetchServicesFromPayload();
  const services = Array.isArray(remote) && remote.length > 0 ? remote : SERVICES;

  return <ServicesListClient services={services} />;
}

