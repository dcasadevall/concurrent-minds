import type { Lang } from "@/lib/i18n";

export const site = {
  name: "Concurrent Minds",
  legalName: "Concurrent Systems AI",
  person: "Daniel Casadevall",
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
