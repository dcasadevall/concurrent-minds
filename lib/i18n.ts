export const langs = ["en", "es"] as const;
export type Lang = (typeof langs)[number];

export const defaultLang: Lang = "en";

export function isLang(value: string): value is Lang {
  return (langs as readonly string[]).includes(value);
}

export const otherLang: Record<Lang, Lang> = { en: "es", es: "en" };

export const langName: Record<Lang, string> = {
  en: "English",
  es: "Español",
};

type Dict = Record<Lang, string>;

export const t = {
  // ── Meta ────────────────────────────────────────────────────────────────
  siteTitle: {
    en: "Concurrent Minds — real-time & AI systems engineering, Barcelona",
    es: "Concurrent Minds — ingeniería de sistemas en tiempo real e IA, Barcelona",
  } satisfies Dict,
  siteDescription: {
    en: "Concurrent Systems AI — high-concurrency real-time systems and AI content-generation pipelines, designed and operated by Daniel Casadevall Pino in Barcelona.",
    es: "Concurrent Systems AI — sistemas en tiempo real de alta concurrencia y pipelines de generación de contenido por IA, diseñados y operados por Daniel Casadevall Pino en Barcelona.",
  } satisfies Dict,

  // ── Nav ─────────────────────────────────────────────────────────────────
  navComponents: { en: "Components", es: "Componentes" } satisfies Dict,
  navProof: { en: "Proof", es: "Evidencia" } satisfies Dict,
  navDemos: { en: "Demos", es: "Demos" } satisfies Dict,
  navTrack: { en: "Experience", es: "Experiencia" } satisfies Dict,
  navContact: { en: "Contact", es: "Contacto" } satisfies Dict,
  backToAll: { en: "All components", es: "Todos los componentes" } satisfies Dict,

  // ── Hero ────────────────────────────────────────────────────────────────
  heroKicker: { en: "Concurrent Systems AI", es: "Concurrent Systems AI" } satisfies Dict,
  heroTitle: {
    en: "Real-time systems and AI generation pipelines.",
    es: "Sistemas en tiempo real y pipelines de generación por IA.",
  } satisfies Dict,
  heroBody: {
    en: "I design, build and operate the two kinds of system that break first under load: server-authoritative multiplayer backends — replication, tick synchronisation, low-latency streaming — and the orchestrated AI pipelines that turn a topic into finished, fact-checked multimodal content. Fifteen years of it, most recently on the multiplayer backend behind Pokémon GO.",
    es: "Diseño, construyo y opero los dos tipos de sistema que se rompen primero bajo carga: backends multijugador servidor-autoritativos —replicación, sincronización de tick, streaming de baja latencia— y los pipelines de IA orquestados que convierten un tema en contenido multimodal acabado y verificado. Quince años haciéndolo, los últimos en el backend multijugador de Pokémon GO.",
  } satisfies Dict,
  heroCtaComponents: { en: "See the components", es: "Ver los componentes" } satisfies Dict,
  heroCtaDemo: { en: "See the demos", es: "Ver las demos" } satisfies Dict,
  availability: {
    en: "Available for engagements from 2027",
    es: "Disponible para proyectos a partir de 2027",
  } satisfies Dict,

  // ── Components section ──────────────────────────────────────────────────
  componentsTitle: { en: "Seven components", es: "Siete componentes" } satisfies Dict,
  componentsIntro: {
    en: "The platform is built from seven components. The first three are published as open source under my own name and run in a demo you can play in a browser. The last four are designs of mine that have been in production since 2025 on a generative-learning platform.",
    es: "La plataforma se compone de siete componentes. Los tres primeros están publicados en código abierto bajo mi nombre y funcionan en una demo que puedes probar en el navegador. Los cuatro últimos son diseños propios en producción desde 2025 en una plataforma de aprendizaje generativo.",
  } satisfies Dict,
  groupRealtime: { en: "Real-time infrastructure", es: "Infraestructura en tiempo real" } satisfies Dict,
  groupAi: { en: "AI generation pipeline", es: "Pipeline de generación por IA" } satisfies Dict,
  openSource: { en: "Open source", es: "Código abierto" } satisfies Dict,
  inProduction: { en: "In production since 2025", es: "En producción desde 2025" } satisfies Dict,
  readMore: { en: "Read the design", es: "Leer el diseño" } satisfies Dict,

  // ── Component detail ────────────────────────────────────────────────────
  theProblem: { en: "The problem", es: "El problema" } satisfies Dict,
  theDesign: { en: "The design", es: "El diseño" } satisfies Dict,
  theEvidence: { en: "Evidence", es: "Evidencia" } satisfies Dict,
  componentLabel: { en: "Component", es: "Componente" } satisfies Dict,
  prev: { en: "Previous", es: "Anterior" } satisfies Dict,
  next: { en: "Next", es: "Siguiente" } satisfies Dict,

  // ── Proof ───────────────────────────────────────────────────────────────
  proofTitle: { en: "Proof you can click", es: "Evidencia que puedes comprobar" } satisfies Dict,
  proofIntro: {
    en: "Everything below is public and verifiable today.",
    es: "Todo lo que sigue es público y verificable hoy.",
  } satisfies Dict,

  // ── Track record ────────────────────────────────────────────────────────
  trackTitle: { en: "What I bring", es: "Lo que aporto" } satisfies Dict,
  trackIntro: {
    en: "Systems that had to hold up with millions of people on them at once. Named references are available on request.",
    es: "Sistemas que tuvieron que aguantar con millones de personas encima a la vez. Referencias con nombre, disponibles a petición.",
  } satisfies Dict,

  // ── Demos ───────────────────────────────────────────────────────────────
  demosTitle: { en: "Demos", es: "Demos" } satisfies Dict,
  demosIntro: {
    en: "Things you can run, not screenshots of things I once ran. Each one is open source under my own name, with the measured numbers next to it.",
    es: "Cosas que puedes ejecutar, no capturas de cosas que ejecuté una vez. Cada una es código abierto bajo mi nombre, con sus números medidos al lado.",
  } satisfies Dict,
  demosMore: {
    en: "More open source",
    es: "Más código abierto",
  } satisfies Dict,
  demosMoreIntro: {
    en: "Smaller repositories that back up the same components.",
    es: "Repositorios más pequeños que respaldan los mismos componentes.",
  } satisfies Dict,
  playDemo: { en: "Play the demo", es: "Probar la demo" } satisfies Dict,
  viewSource: { en: "Source code", es: "Código fuente" } satisfies Dict,
  runLocally: { en: "Run it locally", es: "Ejecútalo localmente" } satisfies Dict,
  demoComponent: { en: "Component", es: "Componente" } satisfies Dict,

  // ── Contact ─────────────────────────────────────────────────────────────
  contactTitle: { en: "Get in touch", es: "Hablemos" } satisfies Dict,
  contactBody: {
    en: "Engineering engagements in real-time infrastructure and applied AI, from Barcelona, worldwide. Retainers and day rates; IP retained and licensed.",
    es: "Proyectos de ingeniería en infraestructura en tiempo real e IA aplicada, desde Barcelona, en remoto. Iguala o tarifa diaria; la propiedad intelectual se retiene y se licencia.",
  } satisfies Dict,

  // ── Footer ──────────────────────────────────────────────────────────────
  footerRole: { en: "Founder and engineer", es: "Fundador e ingeniero" } satisfies Dict,
} as const;
