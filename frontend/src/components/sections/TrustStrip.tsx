import { useLang } from "@/i18n/LanguageProvider";

// Logo-style wordmarks rendered in pure SVG so the trust strip works
// without external assets and stays crisp at any size.
const LOGOS: { name: string; node: React.ReactNode }[] = [
  {
    name: "Nova Finance",
    node: (
      <span className="font-display font-extrabold tracking-tight text-xl">
        nova<span className="text-cyan">.</span>finance
      </span>
    ),
  },
  {
    name: "MediTrack",
    node: (
      <span className="font-display font-bold tracking-tight text-xl uppercase">
        Medi<span className="text-cyan">Track</span>
      </span>
    ),
  },
  {
    name: "Loop Commerce",
    node: (
      <span className="inline-flex items-center gap-1.5 font-display font-bold text-xl tracking-tight">
        <span className="grid h-5 w-5 place-items-center rounded-full border-2 border-current" />
        Loop
      </span>
    ),
  },
  {
    name: "PayStream",
    node: (
      <span className="font-display font-extrabold tracking-tight text-xl italic">
        Pay<span className="text-cyan not-italic">/</span>Stream
      </span>
    ),
  },
  {
    name: "ClinicSync",
    node: (
      <span className="font-display font-semibold tracking-widest text-base uppercase">
        Clinic<span className="font-extrabold">Sync</span>
      </span>
    ),
  },
  {
    name: "Vault SaaS",
    node: (
      <span className="font-display font-black tracking-tight text-xl">
        ▲ VAULT
      </span>
    ),
  },
];

interface Props {
  showHeading?: boolean;
  bg?: "default" | "surface";
}

export default function TrustStrip({ showHeading = true, bg = "default" }: Props) {
  const { t } = useLang();
  return (
    <section className={bg === "surface" ? "py-16 md:py-20 bg-surface" : "py-16 md:py-20"}>
      <div className="container-zs">
        {showHeading && (
          <div className="text-center max-w-2xl mx-auto mb-10">
            <p className="eyebrow">{t("home.trust.title")}</p>
            <p className="mt-3 text-muted-foreground">{t("home.trust.desc")}</p>
          </div>
        )}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-8 gap-y-10 items-center justify-items-center">
          {LOGOS.map((l) => (
            <div
              key={l.name}
              className="text-muted-foreground/70 hover:text-primary transition-colors"
              aria-label={l.name}
            >
              {l.node}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
