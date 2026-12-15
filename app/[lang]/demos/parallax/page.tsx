import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer, Header } from "@/components/Chrome";
import { ParallaxScene } from "@/components/ParallaxScene";
import { parallaxScenes } from "@/content/parallax";
import { site } from "@/content/site";
import { isLang, langs, type Lang } from "@/lib/i18n";

export function generateStaticParams() {
  return langs.map((lang) => ({ lang }));
}

const L = (en: string, es: string) => ({ en, es });

const copy = {
  eyebrow: L("The Platform", "La plataforma"),
  title: L("Depth from one photograph", "Profundidad a partir de una foto"),
  intro: L(
    "Move the pointer over the third panel. Nothing is being generated — the layers were cut once, and your browser is moving them.",
    "Mueve el puntero sobre el tercer panel. No se está generando nada: las capas se recortaron una vez y tu navegador las está moviendo.",
  ),
  depth: L("Depth", "Profundidad"),
  original: L("Original", "Original"),
  result: L("Move me", "Muévelo"),
  hint: L("hover to move the camera", "pasa el ratón para mover la cámara"),
  how: L("How it works", "Cómo funciona"),
  back: L("Demos", "Demos"),
};

const STEPS = [
  L(
    "**Depth.** A model estimates how far away every pixel is. It returns a surface, not a set of objects — and it guesses convex, so a flat brass dial comes back as a dome.",
    "**Profundidad.** Un modelo estima a qué distancia está cada píxel. Devuelve una superficie, no un conjunto de objetos, y tiende a lo convexo: un disco plano de latón vuelve como una cúpula.",
  ),
  L(
    "**Planes.** The depth histogram is clustered to find where the gaps are. The thresholds have to come from the image: on this headland the keeper reads *between* the near rocks and the far cliff, so any fixed rule puts him in the wrong layer.",
    "**Planos.** Se agrupa el histograma de profundidad para encontrar dónde están los huecos. Los umbrales deben salir de la imagen: en este promontorio el farero queda *entre* las rocas cercanas y el acantilado lejano, así que cualquier regla fija lo coloca en la capa equivocada.",
  ),
  L(
    "**The gap behind.** When a foreground layer moves it uncovers something the camera never saw. A warp can only stretch its neighbour across that gap, which is why displacement-based parallax tears. The background is repainted without the subject instead.",
    "**El hueco de detrás.** Cuando una capa del primer plano se mueve, descubre algo que la cámara nunca vio. Una deformación solo puede estirar lo vecino sobre ese hueco, y por eso el paralaje por desplazamiento se rompe. En su lugar, el fondo se repinta sin el sujeto.",
  ),
  L(
    "**Composite.** Each layer moves rigidly at a rate set by its depth, and keeps its edge. That is what makes it read as a camera rather than as a distortion.",
    "**Composición.** Cada capa se mueve rígidamente a un ritmo marcado por su profundidad y conserva su contorno. Eso es lo que hace que se lea como una cámara y no como una deformación.",
  ),
];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ lang: string }>;
}): Promise<Metadata> {
  const { lang } = await params;
  if (!isLang(lang)) return {};
  return {
    title: `${copy.title[lang]} — ${site.name}`,
    description: copy.intro[lang],
    alternates: {
      canonical: `/${lang}/demos/parallax`,
      languages: { en: "/en/demos/parallax", es: "/es/demos/parallax" },
    },
  };
}

export default async function ParallaxDemo({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang: raw } = await params;
  if (!isLang(raw)) notFound();
  const lang: Lang = raw;

  return (
    <>
      <Header lang={lang} path="/demos" />
      <main className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
          {copy.eyebrow[lang]}
        </p>
        <h1 className="mt-4 text-balance text-[30px] font-semibold leading-[1.15] tracking-tight sm:text-[40px]">
          {copy.title[lang]}
        </h1>
        <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-fg-muted">
          {copy.intro[lang]}
        </p>

        {parallaxScenes.map((scene) => (
          <section key={scene.slug} className="mt-12">
            <h2 className="text-[15px] font-semibold tracking-tight">{scene.title[lang]}</h2>
            <ParallaxScene
              scene={{
                name: scene.slug,
                caption: scene.caption[lang],
                depth: `/parallax/${scene.slug}/depth.jpg`,
                original: `/parallax/${scene.slug}/original.jpg`,
                plate: `/parallax/${scene.slug}/plate.jpg`,
                layers: scene.layers.map((l) => `/parallax/${scene.slug}/${l}`),
                travel: scene.travel,
              }}
              labels={{
                depth: copy.depth[lang],
                original: copy.original[lang],
                result: copy.result[lang],
                hint: copy.hint[lang],
              }}
            />
          </section>
        ))}

        <section className="mt-16">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
            {copy.how[lang]}
          </h2>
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
