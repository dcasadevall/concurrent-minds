import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cacheLife } from "next/cache";
import { Footer, Header } from "@/components/Chrome";
import { SegmentGallery } from "@/components/SegmentGallery";
import { PipelineFlow } from "@/components/PipelineFlow";
import { RunningTally } from "@/components/RunningTally";
import type { Clip } from "@/components/SegmentPlayer";
import { site } from "@/content/site";
import { isLang, langs, type Lang } from "@/lib/i18n";

export function generateStaticParams() {
  return langs.map((lang) => ({ lang }));
}

const L = (en: string, es: string) => ({ en, es });

const copy = {
  title: L("Text to video, live", "De texto a vídeo, en directo"),
  intro: L(
    "Type a subject. Get a video in seconds, for pennies.",
    "Escribe un tema. Ten un vídeo en segundos, por céntimos.",
  ),
  heading: L("Make one", "Crea uno"),
  blurb: L(
    "A title or a question. Free, limited to ten a day per visitor so the demo stays up.",
    "Un título o una pregunta. Gratis, con un límite de diez al día por visitante para que la demo siga en pie.",
  ),
  placeholder: L(
    "Why lighthouses were built where they were",
    "Por qué los faros se construyeron donde se construyeron",
  ),
  generate: L("Generate", "Generar"),
  generating: L("Generating…", "Generando…"),
  empty: L(
    "The demo endpoint is not reachable right now. The pipeline it runs is described below.",
    "El endpoint de la demo no está disponible ahora mismo. El pipeline que ejecuta se describe más abajo.",
  ),
  limitVisitor: L(
    "You have used your videos for today.",
    "Has usado tus vídeos por hoy.",
  ),
  limitGlobal: L(
    "The demo has reached its daily limit. Come back tomorrow.",
    "La demo ha alcanzado su límite diario. Vuelve mañana.",
  ),
  failed: L("That did not work. Try again.", "No ha funcionado. Inténtalo otra vez."),
  of: L("of", "de"),
  close: L("Close", "Cerrar"),
  segments: L("segments", "segmentos"),
  remaining: L("left today", "restantes hoy"),
  share: L("Share", "Compartir"),
  copied: L("Link copied", "Enlace copiado"),
  how: L("How it works", "Cómo funciona"),
  tallyVideos: L("videos made", "vídeos creados"),
  tallySegments: L("segments", "segmentos"),
  tallyImages: L("images generated", "imágenes generadas"),
  tallySpent: L("spent, total", "gastado en total"),
  tallyNote: L(
    "Everything this demo has ever made. Cost is estimated from published provider rates, neither provider returns a billed figure, and it covers images, narration and the script.",
    "Todo lo que esta demo ha creado. El coste es una estimación según las tarifas públicas de los proveedores, ninguno devuelve una cifra facturada, e incluye imágenes, narración y guion.",
  ),
  back: L("The Platform", "La plataforma"),
};

const STEPS = [
  L(
    "**Script.** A language model turns the subject into a handful of spoken paragraphs, one per segment. Text is the cheapest call in the pipeline by an order of magnitude, so there is no reason to make anyone write what a model can.",
    "**Guion.** Un modelo de lenguaje convierte el tema en unos pocos párrafos hablados, uno por segmento. El texto es la llamada más barata del pipeline por un orden de magnitud, así que no tiene sentido pedirle a nadie que escriba lo que un modelo puede escribir.",
  ),
  L(
    "**Image and voice, together.** Neither depends on the other and the image is the slow one, so they run at the same time. Serialising them would roughly double the wait for nothing.",
    "**Imagen y voz, a la vez.** Ninguna depende de la otra y la imagen es la lenta, así que van en paralelo. Encadenarlas duplicaría la espera sin ganar nada.",
  ),
  L(
    "**A camera move per still.** The image is scaled once and a crop window travels across it. Animating the scale instead costs 45× the CPU, which is the difference between rendering this per request and not.",
    "**Un movimiento de cámara por imagen.** La imagen se escala una vez y una ventana de recorte la recorre. Animar la escala cuesta 45× más CPU, que es la diferencia entre poder renderizar esto por petición o no.",
  ),
  L(
    "**Join.** Every segment came out of the same encoder with the same settings, so joining them is a copy rather than a re-encode, it costs less than rendering one segment did.",
    "**Unión.** Cada segmento sale del mismo codificador con los mismos ajustes, así que unirlos es una copia y no una recodificación: cuesta menos que renderizar un solo segmento.",
  ),
];

/**
 * The carousel, fetched on the server.
 *
 * It is the same list for everyone, so rendering it server-side means the page
 * arrives complete rather than empty-then-populated — and the endpoint being
 * down degrades to a page that still explains the pipeline, instead of one
 * that flashes a gallery that never fills.
 *
 * `"use cache"` rather than a plain fetch: this project runs with
 * `cacheComponents`, under which an uncached fetch blocks prerendering
 * outright.
 *
 * The lifetime is short and explicit. Visitors add to this list, so a page
 * built when the endpoint was empty must not keep insisting it is empty —
 * which is exactly what the coarser presets did. Thirty seconds is long enough
 * to absorb a burst of traffic and short enough that a new clip appears while
 * whoever made it is still on the page.
 *
 * The endpoint being unreachable degrades to an empty gallery on a page that
 * still explains the pipeline, rather than to a build failure.
 */
async function loadCarousel(endpoint: string): Promise<Clip[]> {
  "use cache";
  cacheLife({ stale: 30, revalidate: 30, expire: 300 });
  try {
    const res = await fetch(`${endpoint}/api/videos`);
    if (!res.ok) return [];
    const body = (await res.json()) as { videos?: Clip[] };
    return body.videos ?? [];
  } catch {
    return [];
  }
}

type Totals = {
  videos: number;
  segments: number;
  seconds: number;
  images: number;
  estimatedUsd: number;
  pricedVideos: number;
  ratesAsOf: string;
};

/**
 * The tally, on the same terms as the carousel.
 *
 * Cached briefly rather than per request: it changes only when somebody
 * generates something, and a visitor who has just done that should see their
 * own video counted while they are still looking at it.
 *
 * The endpoint being down returns nothing and the band is simply not
 * rendered, which is better than a row of zeros that reads as a broken demo.
 */
async function loadTotals(endpoint: string): Promise<Totals | null> {
  "use cache";
  cacheLife({ stale: 30, revalidate: 30, expire: 300 });
  try {
    const res = await fetch(`${endpoint}/api/health`);
    if (!res.ok) return null;
    const body = (await res.json()) as { totals?: Totals };
    return body.totals ?? null;
  } catch {
    return null;
  }
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return {
    title: `${copy.title[lang]} · ${site.name}`,
    description: copy.intro[lang],
    alternates: {
      canonical: `/${lang}/demos/segments`,
      languages: { en: "/en/demos/segments", es: "/es/demos/segments" },
    },
  };
}

export default async function SegmentsDemo({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: raw } = await params;
  if (!isLang(raw)) notFound();
  const lang: Lang = raw;

  // Absent in development, where the API runs on localhost.
  const endpoint = process.env["NEXT_PUBLIC_SEGMENT_API"] ?? "http://localhost:8900";
  const [initial, totals] = await Promise.all([
    loadCarousel(endpoint),
    loadTotals(endpoint),
  ]);

  return (
    <>
      <Header lang={lang} path="/demos" />
      <main className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
          {copy.back[lang]}
        </p>
        <h1 className="mt-4 text-balance text-[30px] font-semibold leading-[1.15] tracking-tight sm:text-[40px]">
          {copy.title[lang]}
        </h1>
        <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-fg-muted">
          {copy.intro[lang]}
        </p>

        {totals ? (
          <RunningTally
            totals={totals}
            labels={{
              videos: copy.tallyVideos[lang],
              segments: copy.tallySegments[lang],
              images: copy.tallyImages[lang],
              spent: copy.tallySpent[lang],
              note: copy.tallyNote[lang],
            }}
          />
        ) : null}

        <SegmentGallery
          endpoint={endpoint}
          initial={initial}
          labels={{
            heading: copy.heading[lang],
            blurb: copy.blurb[lang],
            placeholder: copy.placeholder[lang],
            generate: copy.generate[lang],
            generating: copy.generating[lang],
            empty: copy.empty[lang],
            limitVisitor: copy.limitVisitor[lang],
            limitGlobal: copy.limitGlobal[lang],
            failed: copy.failed[lang],
            of: copy.of[lang],
            close: copy.close[lang],
            segments: copy.segments[lang],
            remaining: copy.remaining[lang],
            share: copy.share[lang],
            copied: copy.copied[lang],
          }}
        />

        <section className="mt-14">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
            {copy.how[lang]}
          </h2>
          <PipelineFlow lang={lang} variant="demo" />
          <ol className="mt-4 space-y-3">
            {STEPS.map((step, i) => (
              <li key={i} className="flex gap-3">
                <span className="mt-0.5 font-mono text-[12px] text-fg-faint">{i + 1}</span>
                <span
                  className="text-[15.5px] leading-relaxed text-fg-muted [&_strong]:font-semibold [&_strong]:text-fg"
                  dangerouslySetInnerHTML={{
                    __html: step[lang].replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>"),
                  }}
                />
              </li>
            ))}
          </ol>
        </section>

        <div className="mt-12 border-t border-line pt-6">
          <Link
            href={`/${lang}/demos`}
            className="font-mono text-[12.5px] text-fg-muted transition-colors hover:text-accent"
          >
            ← {copy.back[lang]}
          </Link>
        </div>
      </main>
      <Footer lang={lang} />
    </>
  );
}
