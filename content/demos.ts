import type { Lang } from "@/lib/i18n";

export type Demo = {
  slug: string;
  title: Record<Lang, string>;
  summary: Record<Lang, string>;
  /** Snapshot in public/demos. Real captures only — never a mock-up. */
  image: string;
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
    slug: "swarm",
    title: {
      en: "swarm — hundreds of thousands simulated, dozens on the wire",
      es: "swarm — cientos de miles simuladas, decenas en la red",
    },
    summary: {
      en: "A Go server simulating tens of thousands of entities at a fixed 30 Hz tick. Every client receives only the couple of hundred it can actually see: a spatial grid decides who is relevant, positions are quantised to 16 bits, and only changed fields go on the wire. Fly the camera through a live slice of the world and watch the numbers move. The hosted demo runs on a single shared core; the same code steps a million entities in 1.04 ms on a 16-core laptop.",
      es: "Un servidor en Go que simula decenas de miles de entidades a tick fijo de 30 Hz. Cada cliente recibe solo el par de cientos que de verdad puede ver: una rejilla espacial decide quién es relevante, las posiciones se cuantizan a 16 bits y solo viajan los campos que cambian. Mueve la cámara por una porción viva del mundo y mira cómo cambian los números. La demo alojada corre en un único núcleo compartido; el mismo código procesa un millón de entidades en 1,04 ms en un portátil de 16 núcleos.",
    },
    image: "/demos/swarm.jpg",
    imageAlt: {
      en: "The swarm demo: coloured entities trailing across a dark field, with a stats panel reading 40,000 simulated and 217 in view",
      es: "La demo swarm: entidades de colores dejando estela sobre un fondo oscuro, con un panel que indica 40.000 simuladas y 217 a la vista",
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
    imageAlt: {
      en: "The multiplayer prototype running in a browser: capsule players on a grid floor with health bars and a projectile in flight",
      es: "El prototipo multijugador en un navegador: jugadores cápsula sobre un suelo de rejilla con barras de vida y un proyectil en vuelo",
    },
    // Static Unity build under public/. Next.js does not serve a directory index,
    // so the file is named explicitly; vercel.json sets the gzip headers it needs.
    play: "/play/multiplayer-prototype/index.html",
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
      en: "A Java gRPC backend for an application of my own: typed Protobuf schemas shared between server and clients, deployed to the cloud. The same approach behind the platform APIs in component 3 — contracts in the schema, not in documentation.",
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
      en: "A local-network multiplayer application with session replay — state synchronised between players around one table, and the whole session reproducible afterwards.",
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
