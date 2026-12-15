import type { Lang } from "@/lib/i18n";

/**
 * The parallax scenes.
 *
 * Each one is a photograph the pipeline has taken apart: a depth map it
 * inferred, cut-outs it made from that, and a background it painted in behind
 * the subject. The browser composites them, so moving the camera costs
 * nothing and the visitor does it themselves.
 *
 * Built by `depth-parallax`'s `layers` command and copied into public/. The
 * engine is private; these are its output.
 */

export type ParallaxSceneContent = {
  slug: string;
  title: Record<Lang, string>;
  caption: Record<Lang, string>;
  /** Travel factors, far to near, matching the layer files. */
  travel: number[];
  layers: string[];
};

export const parallaxScenes: ParallaxSceneContent[] = [
  {
    slug: "lighthouse",
    title: {
      en: "A keeper on a headland",
      es: "Un farero en un promontorio",
    },
    caption: {
      en: "The rocks in front travel furthest, the headland behind barely moves, and the keeper sits between them. Those three rates are what the eye reads as depth.",
      es: "Las rocas del frente son las que más recorren, el promontorio del fondo apenas se mueve y el farero queda entre ambos. Esos tres ritmos son lo que el ojo lee como profundidad.",
    },
    travel: [0.274, 1],
    layers: ["layer-1.png", "layer-2.png"],
  },
  {
    slug: "observatory",
    title: {
      en: "An observatory at blue hour",
      es: "Un observatorio a la hora azul",
    },
    caption: {
      en: "The dome stands between the figure and a valley of cloud, so it moves at a rate of its own — the middle distance is where parallax is most obvious.",
      es: "La cúpula se interpone entre la figura y un valle de nubes, así que se mueve a su propio ritmo: la distancia media es donde el paralaje se nota más.",
    },
    travel: [0.509, 1],
    layers: ["layer-1.png", "layer-2.png"],
  },
];
