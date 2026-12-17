import type { Lang } from "@/lib/i18n";

export const site = {
  name: "Concurrent Minds",
  legalName: "Concurrent Systems AI",
  // Temporary (2026-12-17): "Dani Pino" while the studios review the site for their letters of
  // interest; switch back to "Daniel Casadevall" when Dani says so (also README, i18n, OG card).
  person: "Dani Pino",
  location: { en: "Barcelona", es: "Barcelona" } as Record<Lang, string>,
  email: "hello@concurrent-minds.dev",
  url: "https://concurrent-minds.dev",
  github: "https://github.com/dcasadevall",
  portfolio: "https://dcasadevall.com",
};

export type Credential = {
  stat: Record<Lang, string>;
  body: Record<Lang, string>;
};

export type Employer = {
  name: string;
  work: Record<Lang, string>;
};

/**
 * Past employers (decision 2026-12-14, revised 2026-12-17).
 *
 * Past employers are named; the current employer and clients are not. No dates:
 * a public end date invites the question of what came next. Storm8 refers to the
 * 2014–2017 engine work only. Market Motive is the 2010 education platform.
 *
 * IO Interactive is hidden until Dani says otherwise (2026-12-17): a client
 * reviewing the site does not know about it. To restore, add back first:
 *   { name: "IO Interactive", work: {
 *     en: "Backend team lead for an MMORPG in development: online services architecture.",
 *     es: "Lead del equipo de backend de un MMORPG en desarrollo: arquitectura de servicios online." } }
 * and set the grid in app/[lang]/page.tsx back to lg:grid-cols-5.
 */
export const employers: Employer[] = [
  {
    name: "Niantic",
    work: {
      en: "Launched the AR multiplayer backend (1M concurrent users, 99.9 % availability); ran Pokémon GO infrastructure at 25M concurrent users on Kubernetes.",
      es: "Lanzó el backend multijugador AR (1M de usuarios concurrentes, 99,9 % de disponibilidad); mantuvo la infraestructura de Pokémon GO a 25M de usuarios concurrentes sobre Kubernetes.",
    },
  },
  {
    name: "Apple",
    work: {
      en: "Multithreaded performance in Mail and Calendar; the iCloud CalDAV sync layer.",
      es: "Rendimiento multihilo en Mail y Calendar; la capa de sincronización iCloud CalDAV.",
    },
  },
  {
    name: "Storm8",
    work: {
      en: "Architect of the game engine behind the whole catalogue, at a peak of 1M concurrent users.",
      es: "Arquitecto del motor de juego de todo el catálogo, con un pico de 1M de usuarios concurrentes.",
    },
  },
  {
    name: "Market Motive",
    work: {
      en: "Our own encrypted video streaming for an education platform, built in 2010.",
      es: "Streaming de vídeo cifrado propio para una plataforma educativa, construido en 2010.",
    },
  },
];

/**
 * Credentials. Employers are named in `employers` above (past only); these
 * stats stay short and point at the work, not the company.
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
      en: "network load and deserialisation time, from a JSON-to-Protobuf migration across Storm8's entire catalogue, where I also architected the C# game engine used by every title.",
      es: "de carga de red y de tiempo de deserialización, en una migración de JSON a Protobuf en todo el catálogo de Storm8, donde además diseñé el motor de juego en C# usado por todos los títulos.",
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
