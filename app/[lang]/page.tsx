import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer, Header, Mark } from "@/components/Chrome";
import { components } from "@/content/components";
import { proof, roles, site } from "@/content/site";
import { isLang, langs, t, type Lang } from "@/lib/i18n";

export function generateStaticParams() {
  return langs.map((lang) => ({ lang }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return {
    title: t.siteTitle[lang],
    description: t.siteDescription[lang],
    alternates: {
      canonical: `/${lang}`,
      languages: { en: "/en", es: "/es" },
    },
    openGraph: {
      title: t.siteTitle[lang],
      description: t.siteDescription[lang],
      url: `${site.url}/${lang}`,
      locale: lang === "es" ? "es_ES" : "en_US",
    },
  };
}

function ArrowRight({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className={className} fill="none">
      <path
        d="M3 8h9.5M9 4.5 12.5 8 9 11.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SectionHeading({
  id,
  eyebrow,
  title,
  intro,
}: {
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
}) {
  return (
    <div className="max-w-2xl">
      <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">{eyebrow}</p>
      <h2
        id={id}
        className="mt-3 text-balance text-[26px] font-semibold tracking-tight sm:text-[32px]"
      >
        {title}
      </h2>
      {intro ? <p className="mt-4 text-[15px] leading-relaxed text-fg-muted">{intro}</p> : null}
    </div>
  );
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: raw } = await params;
  if (!isLang(raw)) notFound();
  const lang: Lang = raw;

  const realtime = components.filter((c) => c.group === "realtime");
  const ai = components.filter((c) => c.group === "ai");
  const featured = proof.filter((p) => p.featured);
  const rest = proof.filter((p) => !p.featured);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    legalName: site.legalName,
    url: `${site.url}/${lang}`,
    email: site.email,
    description: t.siteDescription[lang],
    areaServed: "Worldwide",
    address: { "@type": "PostalAddress", addressLocality: "Barcelona", addressCountry: "ES" },
    founder: {
      "@type": "Person",
      name: site.person,
      jobTitle: t.footerRole[lang],
      url: site.portfolio,
      sameAs: [site.github, site.portfolio],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header lang={lang} />

      <main>
        {/* ── Hero ───────────────────────────────────────────────────────── */}
        <section className="relative overflow-hidden border-b border-line">
          <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative mx-auto max-w-5xl px-6 pt-20 pb-20 sm:pt-28 sm:pb-24">
            <div className="inline-flex items-center gap-2 rounded-full border border-line bg-bg-elevated px-3 py-1">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-fg-muted">
                {t.heroKicker[lang]}
              </span>
            </div>

            <h1 className="mt-7 max-w-3xl text-balance text-[38px] font-semibold leading-[1.08] tracking-tight sm:text-[56px]">
              {t.heroTitle[lang]}
            </h1>

            <p className="mt-6 max-w-2xl text-[16.5px] leading-relaxed text-fg-muted sm:text-[17.5px]">
              {t.heroBody[lang]}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link
                href={`/${lang}#components`}
                className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-[14px] font-medium text-accent-fg transition-colors hover:bg-accent-hover"
              >
                {t.heroCtaComponents[lang]}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="https://play.unity.com/en/games/c6bef702-ce4b-4eb2-847a-cd47b182e7d6/ecs-multiplayer-prototype"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-line-strong px-4 py-2.5 text-[14px] font-medium transition-colors hover:border-accent hover:text-accent"
              >
                {t.heroCtaDemo[lang]}
              </a>
              <span className="ml-1 text-[13.5px] text-fg-faint">{t.availability[lang]}</span>
            </div>
          </div>
        </section>

        {/* ── Components ─────────────────────────────────────────────────── */}
        <section className="mx-auto max-w-5xl px-6 py-20 sm:py-24">
          <SectionHeading
            id="components"
            eyebrow="01"
            title={t.componentsTitle[lang]}
            intro={t.componentsIntro[lang]}
          />

          <div className="mt-14 space-y-14">
            {(
              [
                { label: t.groupRealtime[lang], items: realtime, badge: t.openSource[lang] },
                { label: t.groupAi[lang], items: ai, badge: t.inProduction[lang] },
              ] as const
            ).map((group) => (
              <div key={group.label}>
                <div className="flex flex-wrap items-center gap-3 border-b border-line pb-3">
                  <h3 className="text-[15px] font-semibold tracking-tight">{group.label}</h3>
                  <span className="rounded-full border border-line bg-bg-elevated px-2.5 py-0.5 font-mono text-[10.5px] uppercase tracking-wider text-fg-muted">
                    {group.badge}
                  </span>
                </div>

                <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                  {group.items.map((c) => (
                    <li key={c.slug}>
                      <Link
                        href={`/${lang}/components/${c.slug}`}
                        className="group flex h-full flex-col rounded-xl border border-line bg-bg-elevated p-5 transition-colors hover:border-accent"
                      >
                        <span className="font-mono text-[11px] text-fg-faint">
                          {String(c.number).padStart(2, "0")}
                        </span>
                        <span className="mt-2.5 text-balance text-[16px] font-semibold leading-snug tracking-tight">
                          {c.title[lang]}
                        </span>
                        <span className="mt-2.5 text-[14px] leading-relaxed text-fg-muted">
                          {c.tagline[lang]}
                        </span>
                        <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-medium text-accent">
                          {t.readMore[lang]}
                          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* ── Proof ──────────────────────────────────────────────────────── */}
        <section className="border-y border-line bg-bg-elevated">
          <div className="mx-auto max-w-5xl px-6 py-20 sm:py-24">
            <SectionHeading
              id="proof"
              eyebrow="02"
              title={t.proofTitle[lang]}
              intro={t.proofIntro[lang]}
            />

            <div className="mt-12 grid gap-4 sm:grid-cols-2">
              {featured.map((p) => (
                <a
                  key={p.href}
                  href={p.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex flex-col rounded-xl border border-line bg-bg p-6 transition-colors hover:border-accent"
                >
                  <Mark className="h-5 w-5 text-accent" />
                  <h3 className="mt-4 text-balance text-[16.5px] font-semibold leading-snug tracking-tight">
                    {p.title[lang]}
                  </h3>
                  <p className="mt-2.5 flex-1 text-[14px] leading-relaxed text-fg-muted">
                    {p.body[lang]}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-medium text-accent">
                    {p.cta[lang]}
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </a>
              ))}
            </div>

            <ul className="mt-4 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
              {rest.map((p) => (
                <li key={p.href} className="bg-bg">
                  <a
                    href={p.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex h-full flex-col p-5 transition-colors hover:bg-accent-soft"
                  >
                    <span className="flex items-center gap-2 text-[14.5px] font-medium tracking-tight">
                      {p.title[lang]}
                      <ArrowRight className="h-3.5 w-3.5 text-fg-faint transition-transform group-hover:translate-x-0.5 group-hover:text-accent" />
                    </span>
                    <span className="mt-1.5 text-[13.5px] leading-relaxed text-fg-muted">
                      {p.body[lang]}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Track record ───────────────────────────────────────────────── */}
        <section className="mx-auto max-w-5xl px-6 py-20 sm:py-24">
          <SectionHeading
            id="track"
            eyebrow="03"
            title={t.trackTitle[lang]}
            intro={t.trackIntro[lang]}
          />

          <ol className="mt-12 border-l border-line">
            {roles.map((r) => (
              <li key={r.company + r.when[lang]} className="relative pb-9 pl-7 last:pb-0">
                <span
                  className="absolute -left-[4.5px] top-[7px] h-[9px] w-[9px] rounded-full border-2 border-bg bg-line-strong"
                  aria-hidden="true"
                />
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="text-[16px] font-semibold tracking-tight">{r.company}</h3>
                  <span className="font-mono text-[11.5px] text-fg-faint">{r.when[lang]}</span>
                </div>
                <p className="mt-1 text-[14px] text-fg-muted">{r.role[lang]}</p>
                <p className="mt-2.5 max-w-2xl text-[14.5px] leading-relaxed text-fg-muted">
                  {r.body[lang]}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* ── Contact ────────────────────────────────────────────────────── */}
        <section id="contact" className="border-t border-line bg-bg-elevated">
          <div className="mx-auto max-w-5xl px-6 py-20 sm:py-24">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">04</p>
              <h2 className="mt-3 text-balance text-[26px] font-semibold tracking-tight sm:text-[32px]">
                {t.contactTitle[lang]}
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-fg-muted">
                {t.contactBody[lang]}
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-[14px] font-medium text-accent-fg transition-colors hover:bg-accent-hover"
                >
                  {site.email}
                  <ArrowRight className="h-4 w-4" />
                </a>
                <span className="text-[13.5px] text-fg-faint">{t.availability[lang]}</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer lang={lang} />
    </>
  );
}
