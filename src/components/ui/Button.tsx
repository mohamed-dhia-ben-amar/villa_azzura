import { useTranslations } from "next-intl";
import type { ReactNode } from "react";

const tones = {
  /** For navy surfaces. */
  light: "bg-white text-navy hover:bg-gold",
  /** For pale surfaces. */
  dark: "bg-navy text-white shadow-[inset_0_0_0_var(--color-gold)] hover:shadow-[inset_0_-4px_0_var(--color-gold)]",
};

type Props = {
  href: string;
  children: ReactNode;
  tone?: keyof typeof tones;
  external?: boolean;
  className?: string;
};

export function ButtonLink({ href, children, tone = "dark", external, className = "" }: Props) {
  return (
    <a
      href={href}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      className={`inline-flex min-h-13 items-center justify-center gap-3 px-7 py-3 font-medium transition-[background-color,box-shadow,translate] duration-200 active:translate-y-px ${tones[tone]} ${className}`}
    >
      {children}
      {external && <NewTabHint />}
    </a>
  );
}

export function NewTabHint() {
  const t = useTranslations();
  return <span className="sr-only">{t("newTab")}</span>;
}
