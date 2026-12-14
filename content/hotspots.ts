import type { Lang } from "@/lib/i18n";

/**
 * Pre-baked output of the hotspot pipeline.
 *
 * Every number here came from a real run against Grounding DINO and Grounded
 * SAM — see github.com/dcasadevall/hotspot. Nothing is hand-placed: the bounds
 * are the tight box around the mask the segmenter actually returned, and each
 * glow layer is that mask applied to the original pixels (object lifted,
 * surroundings dimmed) rather than anything a generative model invented.
 *
 * Shipping the output rather than calling the models live keeps the page free
 * to visit and impossible to run up a bill on, while the pipeline that made it
 * stays public and auditable.
 */

export type HotspotRegion = {
  id: string;
  /** What the detector was asked to find. */
  target: Record<Lang, string>;
  /** Shown when the reader clicks. */
  explainer: Record<Lang, string>;
  /** The scene with this object lifted and everything else dimmed. */
  glow: string;
  /** Tight box around the mask, in source-image pixels. */
  bounds: { x: number; y: number; width: number; height: number };
  detectionScore: number;
  coverage: number;
};

export type HotspotScene = {
  slug: string;
  title: Record<Lang, string>;
  /** The passage the analyst read. */
  passage: Record<Lang, string>;
  image: string;
  /** Natural size of the source image, so boxes can be scaled. */
  imageWidth: number;
  imageHeight: number;
  regions: HotspotRegion[];
};

export const hotspotScenes: HotspotScene[] = [
  {
    slug: "astrolabe",
    title: { en: "Navigation", es: "Navegación" },
    passage: {
      en: "The astrolabe let a navigator measure the angle between the horizon and a star, and from that angle work out latitude.",
      es: "El astrolabio permitía a un navegante medir el ángulo entre el horizonte y una estrella, y a partir de ese ángulo deducir la latitud.",
    },
    image: "/demos/hotspot/astrolabe.jpg",
    imageWidth: 1024,
    imageHeight: 768,
    regions: [
      {
        id: "astrolabe",
        target: { en: "astrolabe", es: "astrolabio" },
        explainer: {
          en: "A navigational instrument that measures the angle between the horizon and a star — enough to work out latitude at sea.",
          es: "Un instrumento de navegación que mide el ángulo entre el horizonte y una estrella: lo suficiente para deducir la latitud en el mar.",
        },
        glow: "/demos/hotspot/astrolabe-0-astrolabe-glow.jpg",
        bounds: { x: 413, y: 230, width: 338, height: 420 },
        detectionScore: 0.772,
        coverage: 0.1106,
      },
    ],
  },
  {
    slug: "microscope",
    title: { en: "The laboratory bench", es: "La mesa de laboratorio" },
    passage: {
      en: "A compound microscope gathers light through a series of lenses so that a specimen only fractions of a millimetre across fills the field of view. The specimen jar beside it holds the samples waiting to be mounted on a slide.",
      es: "Un microscopio compuesto concentra la luz a través de una serie de lentes para que una muestra de apenas fracciones de milímetro llene el campo de visión. El frasco de muestras a su lado guarda lo que espera a ser montado en un portaobjetos.",
    },
    image: "/demos/hotspot/microscope.jpg",
    imageWidth: 1024,
    imageHeight: 768,
    // Only two regions here, and that is the pipeline's doing rather than a
    // curation choice: "lenses" and "specimen" both came back containing 100%
    // of the microscope, so the duplicate_region gate dropped them. The
    // rejections are in the repository's manifest.
    regions: [
      {
        id: "compound-microscope",
        target: { en: "compound microscope", es: "microscopio compuesto" },
        explainer: {
          en: "Two lens systems in series — objective and eyepiece — multiply their magnifications, which is how a few hundred times becomes possible at all.",
          es: "Dos sistemas de lentes en serie —objetivo y ocular— multiplican sus aumentos, que es lo que hace posible llegar a unos cientos de veces.",
        },
        glow: "/demos/hotspot/microscope-0-compound-microscope-glow.jpg",
        bounds: { x: 276, y: 23, width: 471, height: 711 },
        detectionScore: 0.867,
        coverage: 0.1938,
      },
      {
        id: "specimen-jar",
        target: { en: "specimen jar", es: "frasco de muestras" },
        explainer: {
          en: "Samples wait here before they are mounted. The jar is doing the unglamorous half of the work: keeping the specimen intact until the instrument can look at it.",
          es: "Las muestras esperan aquí antes de montarse. El frasco hace la mitad menos vistosa del trabajo: mantener intacta la muestra hasta que el instrumento pueda mirarla.",
        },
        glow: "/demos/hotspot/microscope-1-specimen-jar-glow.jpg",
        bounds: { x: 15, y: 508, width: 190, height: 205 },
        detectionScore: 0.789,
        coverage: 0.0424,
      },
    ],
  },
];
