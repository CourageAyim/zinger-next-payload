import { cn } from "@/lib/utils";
import { useLang } from "@/i18n/LanguageProvider";

interface Props {
  eyebrowKey?: string;
  titleKey: string;
  descriptionKey?: string;
  align?: "left" | "center";
  className?: string;
}

export default function SectionHeading({
  eyebrowKey,
  titleKey,
  descriptionKey,
  align = "center",
  className,
}: Props) {
  const { t } = useLang();
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrowKey && <span className="eyebrow">{t(eyebrowKey)}</span>}
      <h2 className="mt-3 text-primary">{t(titleKey)}</h2>
      {descriptionKey && (
        <p className="mt-5 text-lg text-muted-foreground leading-relaxed">{t(descriptionKey)}</p>
      )}
    </div>
  );
}
