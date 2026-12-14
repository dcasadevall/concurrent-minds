import Link from "next/link";
import { BrandGlyph } from "@/components/BrandGlyph";
import { site } from "@/content/site";
import { t, type Lang } from "@/lib/i18n";

/**
 * The header mark. Re-exported from BrandGlyph so the nav, the favicon and the
 * Apple icon are the same drawing.
 */
export function Mark({ className = "" }: { className?: string }) {
  return <BrandGlyph className={className} />;
}

/**
 * Language switcher.
 *
 * Shows BOTH languages with the current one visibly selected, rather than a
 * single code for the language you would switch to — that was ambiguous: "ES"
 * could read as "you are in Spanish" or "switch to Spanish".
 *
 * Flags are usually a poor proxy for languages (Spanish is not only Spain).
 * They earn their place here because the audience is specific: an evaluator
 * reading in Spain, and studio CTOs reading in English.
 */
function LangSwitch({ lang, path }: { lang: Lang; path: string }) {
  const options: { code: Lang; flag: string; label: string }[] = [
    { code: "en", flag: "🇬🇧", label: "English" },
    { code: "es", flag: "🇪🇸", label: "Español" },
  ];

  return (
    <div
      className="flex items-center gap-0.5 rounded-full border border-line bg-bg-elevated p-0.5"
      role="group"
      aria-label={lang === "es" ? "Idioma" : "Language"}
    >
      {options.map((opt) => {
        const selected = opt.code === lang;
        return (
          <Link
            key={opt.code}
            href={`/${opt.code}${path}`}
            hrefLang={opt.code}
            aria-current={selected ? "true" : undefined}
            aria-label={opt.label}
            title={opt.label}
            className={[
              "flex items-center gap-1.5 rounded-full px-2 py-1 font-mono text-[11px] uppercase tracking-wider transition-colors",
              selected
                ? "bg-accent text-accent-fg"
                : "text-fg-faint hover:text-fg",
            ].join(" ")}
          >
            <span aria-hidden="true" className="text-[12px] leading-none">
              {opt.flag}
            </span>
            {opt.code}
          </Link>
        );
      })}
    </div>
  );
}

export function Header({ lang, path = "" }: { lang: Lang; path?: string }) {
  const nav = [
    { href: `/${lang}#components`, label: t.navComponents[lang] },
    { href: `/${lang}#proof`, label: t.navProof[lang] },
    { href: `/${lang}#track`, label: t.navTrack[lang] },
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center gap-6 px-6">
        <Link
          href={`/${lang}`}
          className="group flex items-center gap-2.5 font-semibold tracking-tight"
        >
          <Mark className="h-[22px] w-[22px] text-accent" />
          <span className="text-[15px]">{site.name}</span>
        </Link>

        <nav className="ml-auto hidden items-center gap-7 text-[13.5px] text-fg-muted sm:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="transition-colors hover:text-fg">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-3 sm:ml-0">
          <a
            href={`mailto:${site.email}`}
            className="hidden text-[13.5px] text-fg-muted transition-colors hover:text-fg sm:inline"
          >
            {t.navContact[lang]}
          </a>
          <LangSwitch lang={lang} path={path} />
        </div>
      </div>
    </header>
  );
}

export function Footer({ lang }: { lang: Lang }) {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-6 py-10 text-[13px] text-fg-muted sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <span className="text-fg">
            {site.person} · {site.location[lang]}
          </span>
          <span className="text-fg-faint">
            {t.footerRole[lang]} · {site.legalName}
          </span>
        </div>
        <div className="flex items-center gap-5">
          <a href={`mailto:${site.email}`} className="transition-colors hover:text-fg">
            {site.email}
          </a>
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-fg"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
