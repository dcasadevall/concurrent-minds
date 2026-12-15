import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer, Header } from "@/components/Chrome";
import { Diagram } from "@/components/Diagram";
import { PipelineFlow } from "@/components/PipelineFlow";
import { components, getComponent } from "@/content/components";
import { site } from "@/content/site";
import { isLang, langs, t, type Lang } from "@/lib/i18n";

export function generateStaticParams() {
  return langs.flatMap((lang) => components.map((c) => ({ lang, slug: c.slug })));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}): Promise<Metadata> {
  const { lang, slug } = await params;
  const c = getComponent(slug);
  if (!isLang(lang) || !c) return {};
  const title = `${c.title[lang]} · ${site.name}`;
  return {
    title,
    description: c.tagline[lang],
    alternates: {
      canonical: `/${lang}/components/${slug}`,
      languages: { en: `/en/components/${slug}`, es: `/es/components/${slug}` },
    },
    openGraph: {
      title,
      description: c.tagline[lang],
      url: `${site.url}/${lang}/components/${slug}`,
      locale: lang === "es" ? "es_ES" : "en_US",
    },
  };
}

function Arrow({ className = "", dir = "right" }: { className?: string; dir?: "left" | "right" }) {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className={className}
      fill="none"
      style={dir === "left" ? { transform: "rotate(180deg)" } : undefined}
    >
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

export default async function ComponentPage({
  params,
}: {
  params: Promise<{ lang: string; slug: string }>;
}) {
  const { lang: raw, slug } = await params;
  if (!isLang(raw)) notFound();
  const lang: Lang = raw;

  const c = getComponent(slug);
  if (!c) notFound();

  const index = components.findIndex((x) => x.slug === slug);
  const prev = index > 0 ? components[index - 1] : null;
  const next = index < components.length - 1 ? components[index + 1] : null;
  const badge =
    c.badge?.[lang] ?? (c.group === "realtime" ? t.openSource[lang] : t.inProduction[lang]);

  return (
    <>
      <Header lang={lang} path={`/components/${slug}`} />

      <main className="mx-auto max-w-3xl px-6 py-14 sm:py-20">
        <Link
          href={`/${lang}#components`}
          className="inline-flex items-center gap-1.5 text-[13px] text-fg-muted transition-colors hover:text-accent"
        >
          <Arrow className="h-3.5 w-3.5" dir="left" />
          {t.backToAll[lang]}
        </Link>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
            {t.componentLabel[lang]} {String(c.number).padStart(2, "0")}
          </span>
          <span className="rounded-full border border-line bg-bg-elevated px-2.5 py-0.5 font-mono text-[10.5px] uppercase tracking-wider text-fg-muted">
            {badge}
          </span>
        </div>

        <h1 className="mt-4 text-balance text-[30px] font-semibold leading-[1.15] tracking-tight sm:text-[40px]">
          {c.title[lang]}
        </h1>
        <p className="mt-4 text-[17px] leading-relaxed text-fg-muted">{c.tagline[lang]}</p>

        {/* Diagram */}
        <figure className="mt-10 overflow-x-auto rounded-xl border border-line bg-bg-elevated p-5 sm:p-7">
          <Diagram name={c.diagram} lang={lang} />
        </figure>

        {/* Problem */}
        <section className="mt-12">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
            {t.theProblem[lang]}
          </h2>
          <p className="mt-3 text-[16px] leading-relaxed">{c.problem[lang]}</p>
        </section>

        {/* Design */}
        <section className="mt-11">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
            {t.theDesign[lang]}
          </h2>
          <ul className="mt-4 space-y-3.5">
            {c.design[lang].map((item, i) => (
              <li key={i} className="flex gap-3.5">
                <span
                  className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                  aria-hidden="true"
                />
                <span className="text-[15.5px] leading-relaxed text-fg-muted">{item}</span>
              </li>
            ))}
          </ul>

          {/* The parallelism is the part a static diagram cannot show: four
              boxes in a row read as four sequential steps. Component 4 gets an
              animated one, directly under the design that describes it. */}
          {c.slug === "generation-pipeline" ? <PipelineFlow lang={lang} /> : null}
        </section>

        {/* Evidence */}
        <section className="mt-11">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
            {t.theEvidence[lang]}
          </h2>
          <div className="mt-4 rounded-xl border-l-2 border-l-accent border-y border-r border-line bg-bg-elevated p-5">
            <p className="text-[15px] leading-relaxed text-fg-muted">{c.evidence[lang]}</p>
            {c.links.length > 0 ? (
              <div className="mt-5 flex flex-wrap gap-2.5">
                {/* Most evidence is a repository and belongs in a new tab.
                    A link into this site does not: it keeps the reader's
                    language and stays in the tab they are already in. */}
                {c.links.map((l) => {
                  const internal = l.href?.startsWith("/") ?? false;
                  const href = internal
                    ? `/${lang}${l.href!.replace(/^\/(en|es)/, "")}`
                    : l.href;
                  const cls =
                    "inline-flex items-center gap-1.5 rounded-lg border border-line-strong px-3 py-1.5 text-[13px] font-medium transition-colors hover:border-accent hover:text-accent";
                  return internal ? (
                    <Link key={l.href} href={href!} className={cls}>
                      {l.label[lang]}
                      <Arrow className="h-3.5 w-3.5" />
                    </Link>
                  ) : (
                    <a key={l.href} href={href} target="_blank" rel="noreferrer" className={cls}>
                      {l.label[lang]}
                      <Arrow className="h-3.5 w-3.5" />
                    </a>
                  );
                })}
              </div>
            ) : null}
          </div>
        </section>

        {/* Prev / next */}
        <nav className="mt-14 grid gap-3 border-t border-line pt-8 sm:grid-cols-2">
          {prev ? (
            <Link
              href={`/${lang}/components/${prev.slug}`}
              className="group rounded-xl border border-line p-4 transition-colors hover:border-accent"
            >
              <span className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-fg-faint">
                <Arrow className="h-3 w-3" dir="left" />
                {t.prev[lang]}
              </span>
              <span className="mt-1.5 block text-[14.5px] font-medium leading-snug tracking-tight group-hover:text-accent">
                {prev.title[lang]}
              </span>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              href={`/${lang}/components/${next.slug}`}
              className="group rounded-xl border border-line p-4 text-right transition-colors hover:border-accent sm:col-start-2"
            >
              <span className="flex items-center justify-end gap-1.5 font-mono text-[11px] uppercase tracking-wider text-fg-faint">
                {t.next[lang]}
                <Arrow className="h-3 w-3" />
              </span>
              <span className="mt-1.5 block text-[14.5px] font-medium leading-snug tracking-tight group-hover:text-accent">
                {next.title[lang]}
              </span>
            </Link>
          ) : null}
        </nav>
      </main>

      <Footer lang={lang} />
    </>
  );
}
