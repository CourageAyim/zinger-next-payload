import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Props {
  title?: string;
  description?: string;
  primaryLabel?: string;
  primaryTo?: string;
  secondaryLabel?: string;
  secondaryTo?: string;
}

export default function CtaBand({
  title = "Have a project in mind? Let's build it.",
  description = "From idea to launch, our engineers help you move fast without breaking what matters.",
  primaryLabel = "Start a Project",
  primaryTo = "/contact",
  secondaryLabel = "Browse Services",
  secondaryTo = "/services",
}: Props) {
  return (
    <section className="section-pad">
      <div className="container-zs">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-hero px-8 py-16 md:px-16 md:py-20 text-white">
          <div className="absolute inset-0 grid-bg opacity-40" />
          <div className="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-cyan/20 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-electric/30 blur-3xl" />

          <div className="relative grid gap-8 lg:grid-cols-12 items-center">
            <div className="lg:col-span-8">
              <h2 className="text-white">{title}</h2>
              <p className="mt-5 text-lg text-white/75 max-w-2xl">{description}</p>
            </div>
            <div className="lg:col-span-4 flex flex-wrap gap-3 lg:justify-end">
              <Button asChild size="lg">
                <Link to={primaryTo}>
                  {primaryLabel} <ArrowRight />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline-light">
                <Link to={secondaryTo}>{secondaryLabel}</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
