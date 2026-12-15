import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer, Header } from "@/components/Chrome";
import { DemoPreview } from "@/components/DemoPreview";
import { HotspotSceneView } from "@/components/HotspotScene";
import { hotspotScenes } from "@/content/hotspots";
import { demos } from "@/content/demos";
import { site } from "@/content/site";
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
  const title = `${t.demosTitle[lang]} · ${site.name}`;
  return {
    title,
    description: t.demosIntro[lang],
    alternates: {
      canonical: `/${lang}/demos`,
      languages: { en: "/en/demos", es: "/es/demos" },
    },
    openGraph: {
      title,
      description: t.demosIntro[lang],
      url: `${site.url}/${lang}/demos`,
      locale: lang === "es" ? "es_ES" : "en_US",
    },
  };
}

function Arrow({ className = "" }: { className?: string }) {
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

export default async function DemosPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: raw } = await params;
  if (!isLang(raw)) notFound();
  const lang: Lang = raw;

  // Only entries with a real captured snapshot get the large treatment; the
  // rest are listed plainly rather than padded with a placeholder image.
  const featured = demos.filter((d) => d.image);
  const rest = demos.filter((d) => !d.image);

  return (
    <>
      <Header lang={lang} path="/demos" />

      <main className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
            {t.heroKicker[lang]}
          </p>
          <h1 className="mt-3 text-balance text-[30px] font-semibold tracking-tight sm:text-[40px]">
            {t.demosTitle[lang]}
          </h1>
        </div>

        {/* The AI half: a scene you can actually touch. */}
        <section className="mt-12">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
              {t.hotspotTitle[lang]}
            </p>
            <h2 className="mt-3 text-balance text-[22px] font-semibold tracking-tight sm:text-[26px]">
              {t.hotspotTitle[lang]}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-fg-muted">
              {t.hotspotIntro[lang]}
            </p>
          </div>

          <div className="mt-8 grid items-start gap-8 lg:grid-cols-2">
            {hotspotScenes.map((scene) => (
              <div key={scene.slug}>
                <p className="mb-3 text-[13.5px] leading-relaxed text-fg-muted">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-fg-faint">
                    {t.hotspotPassage[lang]}:{" "}
                  </span>
                  {scene.passage[lang]}
                </p>
                <HotspotSceneView scene={scene} lang={lang} />
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="https://github.com/dcasadevall/hotspot"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-line-strong px-4 py-2.5 text-[14px] font-medium transition-colors hover:border-accent hover:text-accent"
            >
              {t.viewSource[lang]}
              <Arrow className="h-4 w-4" />
            </a>
            <p className="max-w-xl text-[12.5px] leading-relaxed text-fg-faint">
              {t.hotspotNote[lang]}
            </p>
          </div>
        </section>

        {/* Featured: a real snapshot, the numbers, and the links. */}
        <div className="mt-10 space-y-12">
          {featured.map((demo) => (
            <article
              key={demo.slug}
              className="overflow-hidden rounded-xl border border-line bg-bg-elevated"
            >
              {demo.video ? (
                <DemoPreview
                  mp4={demo.video.mp4}
                  webm={demo.video.webm}
                  poster={demo.image}
                  alt={demo.imageAlt[lang]}
                  priority={demo.slug === "swarm"}
                />
              ) : (
                <div className="relative aspect-[16/10] w-full bg-bg">
                  <Image
                    src={demo.image}
                    alt={demo.imageAlt[lang]}
                    fill
                    sizes="(max-width: 880px) 100vw, 880px"
                    className="object-contain"
                    priority={demo.slug === "swarm"}
                  />
                </div>
              )}

              <div className="p-6 sm:p-7">
                <div className="flex flex-wrap items-center gap-2">
                  {demo.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-line px-2.5 py-0.5 font-mono text-[10.5px] uppercase tracking-wider text-fg-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <h2 className="mt-4 text-balance text-[20px] font-semibold leading-snug tracking-tight sm:text-[23px]">
                  {demo.title[lang]}
                </h2>
                <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-fg-muted">
                  {demo.summary[lang]}
                </p>

                <dl className="mt-6 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
                  {demo.facts.map((fact) => (
                    <div key={fact.en} className="bg-bg-elevated px-3.5 py-3">
                      <dd className="text-[13px] leading-snug text-fg-muted">{fact[lang]}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  {demo.play ? (
                    // A demo on this site is an ordinary link: opening it in a
                    // new tab is a convention for leaving, and `rel=noreferrer`
                    // on an internal link just discards our own analytics.
                    demo.play.startsWith("/") ? (
                      <Link
                        href={`/${lang}${demo.play.replace(/^\/(en|es)/, "")}`}
                        className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-[14px] font-medium text-accent-fg transition-colors hover:bg-accent-hover"
                      >
                        {t.playDemo[lang]}
                        <Arrow className="h-4 w-4" />
                      </Link>
                    ) : (
                      <a
                        href={demo.play}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-[14px] font-medium text-accent-fg transition-colors hover:bg-accent-hover"
                      >
                        {t.playDemo[lang]}
                        <Arrow className="h-4 w-4" />
                      </a>
                    )
                  ) : (
                    <span className="inline-flex items-center gap-2 rounded-lg border border-line-strong px-4 py-2.5 font-mono text-[12.5px] text-fg-muted">
                      {t.runLocally[lang]}
                    </span>
                  )}
                  {/* A proprietary component has no repository to open. Its
                      source link points at the component page instead, which
                      stays in the tab and is labelled for what it is. */}
                  {demo.source.startsWith("/") ? (
                    <Link
                      href={`/${lang}${demo.source.replace(/^\/(en|es)/, "")}`}
                      className="inline-flex items-center gap-2 rounded-lg border border-line-strong px-4 py-2.5 text-[14px] font-medium transition-colors hover:border-accent hover:text-accent"
                    >
                      {t.readMore[lang]}
                    </Link>
                  ) : (
                    <a
                      href={demo.source}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-line-strong px-4 py-2.5 text-[14px] font-medium transition-colors hover:border-accent hover:text-accent"
                    >
                      {t.viewSource[lang]}
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Everything else: listed honestly, without inventing imagery. */}
        {rest.length > 0 ? (
          <section className="mt-16">
            <h2 className="text-[15px] font-semibold tracking-tight">{t.demosMore[lang]}</h2>
            <p className="mt-2 text-[14px] text-fg-muted">{t.demosMoreIntro[lang]}</p>

            <ul className="mt-6 grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-2">
              {rest.map((demo) => (
                <li key={demo.slug} className="bg-bg-elevated">
                  <a
                    href={
                      demo.source.startsWith("/")
                        ? `/${lang}${demo.source.replace(/^\/(en|es)/, "")}`
                        : demo.source
                    }
                    {...(demo.source.startsWith("/")
                      ? {}
                      : { target: "_blank", rel: "noreferrer" })}
                    className="group flex h-full flex-col p-5 transition-colors hover:bg-accent-soft"
                  >
                    <span className="flex items-center gap-2 text-[15px] font-medium tracking-tight">
                      {demo.title[lang]}
                      <Arrow className="h-3.5 w-3.5 text-fg-faint transition-transform group-hover:translate-x-0.5 group-hover:text-accent" />
                    </span>
                    <span className="mt-2 flex-1 text-[13.5px] leading-relaxed text-fg-muted">
                      {demo.summary[lang]}
                    </span>
                    <span className="mt-3 flex flex-wrap gap-1.5">
                      {demo.stack.map((tech) => (
                        <span
                          key={tech}
                          className="font-mono text-[10.5px] uppercase tracking-wider text-fg-faint"
                        >
                          {tech}
                        </span>
                      ))}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <div className="mt-14 border-t border-line pt-8">
          <Link
            href={`/${lang}#components`}
            className="inline-flex items-center gap-2 text-[14px] font-medium text-accent"
          >
            {t.componentsTitle[lang]}
            <Arrow className="h-4 w-4" />
          </Link>
        </div>
      </main>

      <Footer lang={lang} />
    </>
  );
}
