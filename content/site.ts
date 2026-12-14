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

export type Role = {
  company: string;
  when: Record<Lang, string>;
  role: Record<Lang, string>;
  body: Record<Lang, string>;
};

/**
 * Track record. Must not contradict the ENISA CV (Anexo A2).
 * No executive titles anywhere, by design.
 */
export const roles: Role[] = [
  {
    company: "Activision Blizzard",
    when: { en: "2025 — present", es: "2025 — actualidad" },
    role: {
      en: "Senior Software Engineer II — Gameplay (Multiplayer)",
      es: "Senior Software Engineer II — Gameplay (Multijugador)",
    },
    body: {
      en: "Multiplayer engineering on a title in production: networking, server–client state replication and match telemetry.",
      es: "Ingeniería multijugador en un título en producción: networking, replicación de estado entre servidor y clientes y telemetría de partida.",
    },
  },
  {
    company: "IO Interactive",
    when: { en: "2025", es: "2025" },
    role: {
      en: "Lead & Senior Online Programmer — Backend team lead",
      es: "Lead & Senior Online Programmer — Lead del equipo de backend",
    },
    body: {
      en: "Led the backend and online-services team of the Barcelona studio for an MMORPG in development: online-service architecture, technical planning and code review.",
      es: "Lead del equipo de backend y servicios online del estudio de Barcelona para un MMORPG en desarrollo: arquitectura de los servicios online, planificación técnica y revisión de código.",
    },
  },
  {
    company: "Niantic",
    when: { en: "2018 — 2025", es: "2018 — 2025" },
    role: { en: "Staff Software Engineer", es: "Staff Software Engineer" },
    body: {
      en: "Redesigned and implemented the AR multiplayer services backend behind Pokémon GO, Monster Hunter Now and Pikmin Bloom: 99.9 % availability, over 80 % test coverage. Built a web multiplayer engine with transform interpolation and clock synchronisation, and a server-authoritative framework with client prediction and state reconciliation under 50 ms on mobile. Authored the company-standard gRPC API, cutting boilerplate in half.",
      es: "Rediseño e implementación del backend de servicios multijugador AR de Pokémon GO, Monster Hunter Now y Pikmin Bloom: 99,9 % de disponibilidad, más del 80 % de cobertura de tests. Motor multijugador web con interpolación de transformadas y sincronización de reloj, y framework servidor-autoritativo con predicción de cliente y reconciliación de estado por debajo de 50 ms en móvil. API gRPC estándar de la compañía, con la mitad de código repetitivo.",
    },
  },
  {
    company: "Apple",
    when: { en: "2017 — 2018", es: "2017 — 2018" },
    role: { en: "Software Engineer", es: "Software Engineer" },
    body: {
      en: "Multithreaded QoS improvements worth up to 20 % more throughput in Mail and Calendar; refactored the iCloud/CalDAV sync layer for 10 % fewer errors and 15 % more coverage.",
      es: "Mejoras de QoS multihilo de hasta un 20 % más de rendimiento en Mail y Calendar; refactor de la capa de sincronización iCloud/CalDAV con un 10 % menos de errores y un 15 % más de cobertura.",
    },
  },
  {
    company: "Storm8",
    when: { en: "2014 — 2017, 2025", es: "2014 — 2017, 2025" },
    role: { en: "Staff Software Engineer", es: "Staff Software Engineer" },
    body: {
      en: "Architect of the C# game engine — inversion of control, SOLID — used across every title in the company. Migrated all games from JSON to Protobuf: 30 % less network load, 60 % less deserialisation time.",
      es: "Arquitecto del motor de juego en C# —inversión de control, SOLID— usado en todos los títulos de la compañía. Migración de todos los juegos de JSON a Protobuf: 30 % menos de carga de red y 60 % menos de tiempo de deserialización.",
    },
  },
  {
    company: "Market Motive",
    when: { en: "2010 — 2014", es: "2010 — 2014" },
    role: { en: "Lead Developer", es: "Lead Developer" },
    body: {
      en: "Secure video-streaming platform that brought piracy to zero; an HTML5 player with custom encryption; a single-page checkout that lifted conversion from 0.75 % to 1.2 %.",
      es: "Plataforma de streaming de vídeo seguro que redujo la piratería a cero; reproductor HTML5 con cifrado propio; carrito de una sola página que subió la conversión del 0,75 % al 1,2 %.",
    },
  },
];
