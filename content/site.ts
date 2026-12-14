import type { Lang } from "@/lib/i18n";

export const site = {
  name: "Concurrent Minds",
  legalName: "Concurrent Systems AI",
  person: "Daniel Casadevall Pino",
  location: { en: "Barcelona", es: "Barcelona" } as Record<Lang, string>,
  email: "hello@concurrent-minds.dev",
  url: "https://concurrent-minds.dev",
  github: "https://github.com/dcasadevall",
  portfolio: "https://dcasadevall.com",
};

export type ProofItem = {
  title: Record<Lang, string>;
  body: Record<Lang, string>;
  href: string;
  cta: Record<Lang, string>;
  featured?: boolean;
};

/** Public, clickable evidence. Source: Reference/Evidence-Links.md */
export const proof: ProofItem[] = [
  {
    featured: true,
    title: {
      en: "ECS multiplayer prototype — playable in your browser",
      es: "Prototipo multijugador ECS — jugable en el navegador",
    },
    body: {
      en: "A browser client running against the authoritative server deployed on Fly.io. Prediction, reconciliation and delta replication, live.",
      es: "Un cliente en el navegador contra el servidor autoritativo desplegado en Fly.io. Predicción, reconciliación y replicación por deltas, en vivo.",
    },
    href: "https://play.unity.com/en/games/c6bef702-ce4b-4eb2-847a-cd47b182e7d6/ecs-multiplayer-prototype",
    cta: { en: "Play the demo", es: "Probar la demo" },
  },
  {
    featured: true,
    title: {
      en: "ECS multiplayer prototype — source code",
      es: "Prototipo multijugador ECS — código fuente",
    },
    body: {
      en: "Authoritative .NET server and Unity client: prediction and reconciliation, tick sync, delta replication, binary serialiser, LiteNetLib. ~100 commits, 195 source files, 30 test files, GitHub Actions CI with coverage.",
      es: "Servidor .NET autoritativo y cliente Unity: predicción y reconciliación, sincronización de tick, replicación por deltas, serializador binario, LiteNetLib. ~100 commits, 195 ficheros de código, 30 de test, CI en GitHub Actions con cobertura.",
    },
    href: "https://github.com/dcasadevall/multiplayer-prototype",
    cta: { en: "Read the code", es: "Ver el código" },
  },
  {
    featured: true,
    title: {
      en: "swarm — a million entities, a few hundred on the wire",
      es: "swarm — un millón de entidades, unos cientos en la red",
    },
    body: {
      en: "A Go server simulating 1,000,000 entities at 30 Hz. Each client receives only what it can see: interest management, 16-bit quantisation and delta encoding keep it to ~66 KB/s at a 1:4,651 ratio. Benchmarks and tests included; the hot paths allocate nothing.",
      es: "Un servidor en Go que simula 1.000.000 de entidades a 30 Hz. Cada cliente recibe solo lo que puede ver: gestión de interés, cuantización de 16 bits y codificación por deltas lo dejan en ~66 KB/s con una ratio de 1:4.651. Con benchmarks y tests; las rutas críticas no asignan memoria.",
    },
    href: "https://github.com/dcasadevall/swarm",
    cta: { en: "Read the code", es: "Ver el código" },
  },
  {
    title: { en: "Portfolio and résumé", es: "Portfolio y currículum" },
    body: {
      en: "Fifteen years of real-time and multiplayer work, with write-ups of the systems behind it.",
      es: "Quince años de trabajo en tiempo real y multijugador, con artículos sobre los sistemas que hay detrás.",
    },
    href: "https://dcasadevall.com",
    cta: { en: "Open portfolio", es: "Abrir portfolio" },
  },
  {
    title: { en: "gRPC backend (own application)", es: "Backend gRPC (aplicación propia)" },
    body: {
      en: "A Java gRPC service with typed Protobuf schemas and a cloud deployment.",
      es: "Un servicio gRPC en Java con esquemas Protobuf tipados y despliegue en la nube.",
    },
    href: "https://github.com/dcasadevall/tabletop-combat-helper-grpc-api",
    cta: { en: "Read the code", es: "Ver el código" },
  },
  {
    title: { en: "Networked tabletop helper", es: "Asistente de mesa en red" },
    body: {
      en: "A local-network multiplayer application with session replay.",
      es: "Una aplicación multijugador en red local con repetición de sesión.",
    },
    href: "https://github.com/dcasadevall/tabletop-combat-helper",
    cta: { en: "Read the code", es: "Ver el código" },
  },
  {
    title: { en: "Dependency-injection game template", es: "Plantilla de juego con inyección de dependencias" },
    body: {
      en: "Architecture by interfaces, the pattern behind component 7.",
      es: "Arquitectura por interfaces, el patrón que hay detrás del componente 7.",
    },
    href: "https://github.com/dcasadevall/hackathon-game-template",
    cta: { en: "Read the code", es: "Ver el código" },
  },
];

export type Credential = {
  stat: Record<Lang, string>;
  body: Record<Lang, string>;
};

/**
 * Anonymised credentials (decision 2026-12-14).
 *
 * No employer names on the public site: no current or recent employer, no client
 * names. The named CV exists only in the private ENISA annex (Anexo A2).
 * Pokemon GO is the one exception Daniel kept — 2018–2025 work, already public
 * on dcasadevall.com, and the credential that actually signals the expertise.
 */
export const credentials: Credential[] = [
  {
    stat: { en: "15 years", es: "15 años" },
    body: {
      en: "building multiplayer backends and real-time systems for titles with millions of concurrent users.",
      es: "construyendo backends multijugador y sistemas en tiempo real para títulos con millones de usuarios concurrentes.",
    },
  },
  {
    stat: { en: "99.9 %", es: "99,9 %" },
    body: {
      en: "availability on the AR multiplayer services backend behind Pokémon GO, which I redesigned and implemented: clock synchronisation, client prediction and state reconciliation under 50 ms on mobile.",
      es: "de disponibilidad en el backend de servicios multijugador AR de Pokémon GO, que rediseñé e implementé: sincronización de reloj, predicción de cliente y reconciliación de estado por debajo de 50 ms en móvil.",
    },
  },
  {
    stat: { en: "−30 % / −60 %", es: "−30 % / −60 %" },
    body: {
      en: "network load and deserialisation time, from a JSON-to-Protobuf migration across a mobile studio's entire catalogue — where I also architected the C# game engine used by every title.",
      es: "de carga de red y de tiempo de deserialización, en una migración de JSON a Protobuf en todo el catálogo de un estudio móvil — donde además diseñé el motor de juego en C# usado por todos los títulos.",
    },
  },
  {
    stat: { en: "Since 2024", es: "Desde 2024" },
    body: {
      en: "designing and running AI generation pipelines in production: orchestrated multimodal generation, factual verification and automated evaluation, on a generative-learning platform.",
      es: "diseñando y operando pipelines de generación por IA en producción: generación multimodal orquestada, verificación factual y evaluación automática, en una plataforma de aprendizaje generativo.",
    },
  },
];
