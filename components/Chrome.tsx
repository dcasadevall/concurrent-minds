import Link from "next/link";
import { site } from "@/content/site";
import { otherLang, t, type Lang } from "@/lib/i18n";

export function Mark({ className = "" }: { className?: string }) {
  // Two offset tracks converging on a shared tick: concurrency, reconciled.
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="none">
      <circle cx="12" cy="12" r="10.25" stroke="currentColor" strokeWidth="1.5" opacity="0.28" />
      <path
        d="M4 9.2h5.4l2.1 5.6 2.1-5.6H20"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="14.8" r="1.6" fill="currentColor" />
    </svg>
  );
}

function LangToggle({ lang, path }: { lang: Lang; path: string }) {
  const to = otherLang[lang];
  return (
    <Link
      href={`/${to}${path}`}
      hrefLang={to}
      className="rounded-full border border-line px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-fg-muted transition-colors hover:border-accent hover:text-accent"
      aria-label={to === "es" ? "Ver en español" : "View in English"}
    >
      {to}
    </Link>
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
          <LangToggle lang={lang} path={path} />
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
