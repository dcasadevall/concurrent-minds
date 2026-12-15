import type { Lang } from "@/lib/i18n";

export type Demo = {
  slug: string;
  title: Record<Lang, string>;
  summary: Record<Lang, string>;
  /** Poster frame in public/demos. Real captures only — never a mock-up. */
  image: string;
  /** Silent looping preview, same basename as the poster. Optional. */
  video?: { mp4: string; webm: string };
  imageAlt: Record<Lang, string>;
  /** Playable link. Absent when there is nothing to run in a browser. */
  play?: string;
  /** Source repository. */
  source: string;
  stack: string[];
  /** Short measured facts. Numbers must come from a benchmark, not an estimate. */
  facts: Record<Lang, string>[];
};

export const demos: Demo[] = [
  {
    slug: "text-to-video",
    title: {
      en: "Text to video: type a subject, get a video in seconds, for pennies",
      es: "De texto a vídeo: escribe un tema y ten un vídeo en segundos, por céntimos",
    },
    summary: {
      en: "The production engine, running. A subject goes in; a language model writes a script, an image and a voice are generated for each segment at the same time, a camera moves across every still, and the segments are joined into a narrated vertical video, in about twenty seconds. Free, ten a day per visitor. The engine itself is not published; the orchestration pattern it runs is, as segment-stream, a clean-room reference implementation that runs the whole flow offline with no API keys.",
      es: "El motor de producción, funcionando. Entra un tema; un modelo de lenguaje redacta un guion, se generan a la vez una imagen y una voz por segmento, una cámara recorre cada imagen fija y los segmentos se unen en un vídeo vertical narrado, en unos veinte segundos. Gratis, diez al día por visitante. El motor no está publicado; el patrón de orquestación que ejecuta sí lo está, como segment-stream, una implementación de referencia escrita desde cero que corre el flujo entero sin conexión y sin claves de API.",
    },
    // No poster: the gallery on the page is the demo, and a still of a still
    // would add nothing a visitor cannot already see by following the link.
    image: "/demos/text-to-video.jpg",
    imageAlt: {
      en: "A grid of generated vertical videos, each with its own title and segment count",
      es: "Una cuadrícula de vídeos verticales generados, cada uno con su título y su número de segmentos",
    },
    play: "/en/demos/segments",
    // The reference implementation of the pattern, not the engine: the engine
    // is private. Cited here because this card is where a reader meets the
    // pattern, and the repository is the only part of it they can read.
    source: "https://github.com/dcasadevall/segment-stream",
    stack: ["TypeScript", "Vercel", "ffmpeg"],
    // Measured against the deployed endpoint, not a laptop.
    facts: [
      { en: "~20 s warm, end to end", es: "~20 s en caliente, de principio a fin" },
      { en: "4 segments, 1080×1920", es: "4 segmentos, 1080×1920" },
      { en: "Script, image and voice generated", es: "Guion, imagen y voz generados" },
      { en: "10 a day per visitor", es: "10 al día por visitante" },
    ],
  },
  {
    slug: "depth-parallax",
    title: {
      en: "Depth parallax: move the camera yourself",
      es: "Paralaje por profundidad: mueve tú la cámara",
    },
    summary: {
      en: "One photograph, taken apart. A model estimates how far away every pixel is, the depth histogram is clustered into planes, the subject is cut out precisely, and the background is repainted without it, so that when the foreground moves, what it uncovers is a plausible scene rather than a smear. The layers are cut once; your browser moves them, so the camera is yours and costs nothing. The side-by-side shows the depth map and the original alongside the result.",
      es: "Una fotografía, desmontada. Un modelo estima a qué distancia está cada píxel, se agrupa el histograma de profundidad en planos, se recorta el sujeto con precisión y se repinta el fondo sin él, de modo que cuando el primer plano se mueve, lo que descubre es una escena plausible y no un borrón. Las capas se recortan una vez; tu navegador las mueve, así que la cámara es tuya y no cuesta nada. La vista en paralelo muestra el mapa de profundidad y el original junto al resultado.",
    },
    image: "/demos/depth-parallax.jpg",
    imageAlt: {
      en: "Three panels side by side: a greyscale depth map of a headland, the original photograph, and the same scene with its layers shifted by the pointer",
      es: "Tres paneles en paralelo: un mapa de profundidad en escala de grises de un promontorio, la fotografía original y la misma escena con sus capas desplazadas por el puntero",
    },
    play: "/en/demos/parallax",
    // The component page, not a repository: this one is proprietary and
    // unpublished. It is also where the method is written out, which is what
    // a reader following "source" from here actually wants.
    source: "/en/components/depth-parallax",
    stack: ["TypeScript", "ffmpeg", "Depth + SAM"],
    facts: [
      { en: "3 depth planes, found per image", es: "3 planos, hallados por imagen" },
      { en: "Layers cut once, offline", es: "Capas recortadas una vez, sin conexión" },
      { en: "Composited in the browser", es: "Compuesto en el navegador" },
      { en: "Proprietary, not published", es: "Tecnología propia, no publicada" },
    ],
  },

  {
    slug: "swarm",
    title: {
      en: "swarm: hundreds of thousands simulated, dozens on the wire",
      es: "swarm: cientos de miles simuladas, decenas en la red",
    },
    summary: {
      en: "A Go server simulating tens of thousands of entities at a fixed 30 Hz tick. Every client receives only the couple of hundred it can actually see: a spatial grid decides who is relevant, positions are quantised to 16 bits, and only changed fields go on the wire. Fly the camera through a live slice of the world and watch the numbers move. The clip above is a laptop run at the full million; the hosted demo runs 40,000 on a single shared core, and its HUD always reports what it is really doing.",
      es: "Un servidor en Go que simula decenas de miles de entidades a tick fijo de 30 Hz. Cada cliente recibe solo el par de cientos que de verdad puede ver: una rejilla espacial decide quién es relevante, las posiciones se cuantizan a 16 bits y solo viajan los campos que cambian. Mueve la cámara por una porción viva del mundo y mira cómo cambian los números. El clip de arriba es una grabación en portátil con el millón completo; la demo alojada corre 40.000 en un único núcleo compartido, y su panel siempre indica lo que está haciendo de verdad.",
    },
    image: "/demos/swarm.jpg",
    video: { mp4: "/demos/swarm.mp4", webm: "/demos/swarm.webm" },
    imageAlt: {
      en: "swarm recorded on a laptop at the full million: entities trailing across a dark field, the stats panel reading 1,000,000 simulated, 225 in view, 70 KB/s",
      es: "swarm grabado en un portátil con el millón completo: entidades dejando estela sobre un fondo oscuro, con el panel indicando 1.000.000 simuladas, 225 a la vista, 70 KB/s",
    },
    play: "https://swarm-demo.fly.dev/",
    source: "https://github.com/dcasadevall/swarm",
    stack: ["Go", "WebSocket", "Canvas"],
    // Measured on the hosted machine (shared-cpu-1x), not on a laptop: the
    // page must agree with what a visitor actually sees in the HUD.
    facts: [
      { en: "40,000 entities simulated", es: "40.000 entidades simuladas" },
      { en: "~217 sent to each client", es: "~217 enviadas a cada cliente" },
      { en: "~66 KB/s per client", es: "~66 KB/s por cliente" },
      { en: "6 % of the 33 ms tick budget", es: "6 % del presupuesto de 33 ms" },
    ],
  },
  {
    slug: "multiplayer-prototype",
    title: {
      en: "ECS multiplayer prototype",
      es: "Prototipo multijugador ECS",
    },
    summary: {
      en: "An authoritative .NET server and a Unity client sharing one fixed-tick simulation. The client predicts its own input immediately and reconciles when the server disagrees; other players are interpolated between snapshots. The browser build talks WebSocket to the same server that desktop clients reach over UDP.",
      es: "Un servidor .NET autoritativo y un cliente Unity que comparten una misma simulación a tick fijo. El cliente predice su propia entrada de inmediato y reconcilia cuando el servidor discrepa; los demás jugadores se interpolan entre snapshots. La versión de navegador habla WebSocket con el mismo servidor al que los clientes de escritorio llegan por UDP.",
    },
    image: "/demos/multiplayer-prototype.jpg",
    video: {
      mp4: "/demos/multiplayer-prototype.mp4",
      webm: "/demos/multiplayer-prototype.webm",
    },
    imageAlt: {
      en: "The multiplayer prototype running in a browser: capsule players on a grid floor with health bars and a projectile in flight",
      es: "El prototipo multijugador en un navegador: jugadores cápsula sobre un suelo de rejilla con barras de vida y un proyectil en vuelo",
    },
    play: "https://play.unity.com/en/games/c6bef702-ce4b-4eb2-847a-cd47b182e7d6/ecs-multiplayer-prototype",
    source: "https://github.com/dcasadevall/multiplayer-prototype",
    stack: ["C#", ".NET 8", "Unity", "LiteNetLib"],
    facts: [
      { en: "Server-authoritative at 30 Hz", es: "Servidor autoritativo a 30 Hz" },
      { en: "Prediction and reconciliation", es: "Predicción y reconciliación" },
      { en: "195 source files, 30 test files", es: "195 ficheros de código, 30 de test" },
      { en: "CI with coverage", es: "CI con cobertura" },
    ],
  },
  {
    slug: "grpc-backend",
    title: {
      en: "gRPC service backend",
      es: "Backend de servicios gRPC",
    },
    summary: {
      en: "A Java gRPC backend for an application of my own: typed Protobuf schemas shared between server and clients, deployed to the cloud. The same approach behind the platform APIs in component 3, contracts in the schema, not in documentation.",
      es: "Un backend gRPC en Java para una aplicación propia: esquemas Protobuf tipados compartidos entre servidor y clientes, desplegado en la nube. El mismo enfoque que hay detrás de las APIs de plataforma del componente 3: los contratos viven en el esquema, no en la documentación.",
    },
    image: "",
    imageAlt: { en: "", es: "" },
    source: "https://github.com/dcasadevall/tabletop-combat-helper-grpc-api",
    stack: ["Java", "gRPC", "Protobuf"],
    facts: [
      { en: "Typed schemas, shared", es: "Esquemas tipados, compartidos" },
      { en: "Cloud deployment", es: "Despliegue en la nube" },
    ],
  },
  {
    slug: "tabletop-combat-helper",
    title: {
      en: "Networked tabletop helper",
      es: "Asistente de mesa en red",
    },
    summary: {
      en: "A local-network multiplayer application with session replay: state synchronised between players around one table, and the whole session reproducible afterwards.",
      es: "Una aplicación multijugador en red local con repetición de sesión: estado sincronizado entre los jugadores de una misma mesa, y la sesión entera reproducible después.",
    },
    image: "",
    imageAlt: { en: "", es: "" },
    source: "https://github.com/dcasadevall/tabletop-combat-helper",
    stack: ["C#", "Unity"],
    facts: [
      { en: "Local-network multiplayer", es: "Multijugador en red local" },
      { en: "Session replay", es: "Repetición de sesión" },
    ],
  },
  {
    slug: "di-game-template",
    title: {
      en: "Dependency-injection game template",
      es: "Plantilla de juego con inyección de dependencias",
    },
    summary: {
      en: "Architecture by interfaces, with every capability resolved through a container rather than reached for directly. The pattern behind component 7's provider registry: swapping an implementation is configuration, not surgery.",
      es: "Arquitectura por interfaces, con cada capacidad resuelta por un contenedor en lugar de accedida directamente. El patrón que hay detrás del registro de proveedores del componente 7: cambiar una implementación es configuración, no cirugía.",
    },
    image: "",
    imageAlt: { en: "", es: "" },
    source: "https://github.com/dcasadevall/hackathon-game-template",
    stack: ["C#", "Unity"],
    facts: [
      { en: "Inversion of control", es: "Inversión de control" },
      { en: "Real/mock pairs", es: "Pares real/simulado" },
    ],
  },
];

export function getDemo(slug: string) {
  return demos.find((d) => d.slug === slug);
}
