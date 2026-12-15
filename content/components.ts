import type { Lang } from "@/lib/i18n";

export type Evidence = {
  label: Record<Lang, string>;
  href?: string;
};

export type ComponentEntry = {
  slug: string;
  number: number;
  group: "realtime" | "ai";
  title: Record<Lang, string>;
  tagline: Record<Lang, string>;
  problem: Record<Lang, string>;
  design: Record<Lang, string[]>;
  evidence: Record<Lang, string>;
  links: Evidence[];
  diagram: string;
  /**
   * Overrides the badge its group would otherwise carry.
   *
   * The groups badge themselves — realtime is open source, AI is in
   * production since 2025 — which held while every component fitted one of
   * those two sentences. Component 8 does not: it is the applicant's own and
   * deliberately unpublished, so it says so rather than borrowing a label
   * that would be misleading in both directions.
   */
  badge?: Record<Lang, string>;
};

/**
 * The eight components of Concurrent Systems AI.
 *
 * Source of truth: Anexo A3 — "Componentes técnicos de Concurrent Systems AI"
 * (ENISA file, December 2026). Components 1–3 are published as open source;
 * 4–7 are designs running in production since 2025 on a generative-learning
 * platform (US); 8 is proprietary and unpublished. No client is named
 * anywhere, by design.
 */
export const components: ComponentEntry[] = [
  {
    slug: "server-authority",
    number: 1,
    group: "realtime",
    title: {
      en: "Server-authoritative simulation with prediction and reconciliation",
      es: "Simulación servidor-autoritativa con predicción y reconciliación",
    },
    tagline: {
      en: "Responsive play at 50–150 ms RTT, without letting a client cheat.",
      es: "Juego responsivo con latencias de 50–150 ms, sin permitir trampas.",
    },
    problem: {
      en: "A game has to feel instant on a network that is anything but. If the client waits for the server, it feels broken; if the client decides, it can cheat.",
      es: "Un juego debe sentirse inmediato sobre una red que no lo es. Si el cliente espera al servidor, se siente roto; si decide el cliente, puede hacer trampas.",
    },
    design: {
      en: [
        "The server is the single source of truth: it runs the simulation at a fixed tick and decides the outcome of every action.",
        "The client does not wait. It predicts the effect of its own input locally and plays it immediately.",
        "When authoritative state arrives, the client reconciles: it rewinds to the last confirmed state and re-applies the pending inputs.",
        "Other players' entities are interpolated between snapshots behind a fixed display delay.",
      ],
      es: [
        "El servidor es la única fuente de verdad: ejecuta la simulación a tick fijo y decide el resultado de cada acción.",
        "El cliente no espera. Predice localmente el efecto de su propia entrada y la aplica de inmediato.",
        "Cuando llega el estado autoritativo, el cliente reconcilia: vuelve al último estado confirmado y re-aplica las entradas pendientes.",
        "Las entidades ajenas se interpolan entre snapshots con un retardo de visualización fijo.",
      ],
    },
    evidence: {
      en: "Public repository (C#/.NET 8 + Unity; ~100 commits; 195 source files; 30 test files; GitHub Actions CI with a coverage report): the Prediction module (PredictedComponent<T>), Server/Player (input and shot validation) and Simulation (world and tick scheduling). A browser-playable demo runs on Unity Play against a server deployed on Fly.io.",
      es: "Repositorio público (C#/.NET 8 + Unity; ~100 commits; 195 ficheros de código; 30 ficheros de test; CI en GitHub Actions con informe de cobertura): módulo Prediction (PredictedComponent<T>), Server/Player (validación de entradas y disparos) y Simulation (mundo y planificación de ticks). Demo jugable en navegador en Unity Play contra un servidor desplegado en Fly.io.",
    },
    links: [
      {
        label: { en: "Source code", es: "Código fuente" },
        href: "https://github.com/dcasadevall/multiplayer-prototype",
      },
      {
        label: { en: "Playable demo", es: "Demo jugable" },
        href: "https://play.unity.com/en/games/c6bef702-ce4b-4eb2-847a-cd47b182e7d6/ecs-multiplayer-prototype",
      },
    ],
    diagram: "server-authority",
  },
  {
    slug: "tick-sync-replication",
    number: 2,
    group: "realtime",
    title: {
      en: "Tick synchronisation and delta replication",
      es: "Sincronización de tick y replicación por deltas",
    },
    tagline: {
      en: "Bandwidth proportional to what changed, not to the size of the world.",
      es: "Ancho de banda proporcional al cambio, no al tamaño del mundo.",
    },
    problem: {
      en: "Thousands of clients must agree on one world state. Sending the whole world every tick does not scale; sending nothing leaves them drifting apart.",
      es: "Miles de clientes deben coincidir en un mismo estado del mundo. Enviar el mundo entero en cada tick no escala; no enviar nada los deja divergir.",
    },
    design: {
      en: [
        "Client and server share one logical clock. The client estimates the server tick and runs just far enough ahead that its inputs arrive on time.",
        "The server replicates the world as per-entity, per-component deltas, only what changed since the last tick that client confirmed.",
        "A full snapshot is sent on connect, so a joining client starts consistent.",
        "A component-type registry assigns stable identifiers for serialisation.",
      ],
      es: [
        "Cliente y servidor comparten un mismo reloj lógico. El cliente estima el tick del servidor y se adelanta lo justo para que sus entradas lleguen a tiempo.",
        "El servidor replica el mundo como deltas por entidad y por componente, solo lo que cambió desde el último tick confirmado por ese cliente.",
        "Al conectar se envía un snapshot completo, de modo que un cliente que entra arranca consistente.",
        "Un registro de tipos de componente asigna identificadores estables para la serialización.",
      ],
    },
    evidence: {
      en: "Same repository: the TickSync and Replication modules (WorldDeltaMessage, EntityDelta, BinaryComponentSerializer, ClientReplicationSystem), replication integration tests and ClientTickSystem tests, plus the component-id generator under tools/.",
      es: "Mismo repositorio: módulos TickSync y Replication (WorldDeltaMessage, EntityDelta, BinaryComponentSerializer, ClientReplicationSystem), tests de integración de replicación y de ClientTickSystem, y el generador de ids de componente en tools/.",
    },
    links: [
      {
        label: { en: "Source code", es: "Código fuente" },
        href: "https://github.com/dcasadevall/multiplayer-prototype",
      },
      {
        label: { en: "swarm: at 1M entities", es: "swarm: con 1M de entidades" },
        href: "https://github.com/dcasadevall/swarm",
      },
    ],
    diagram: "replication",
  },
  {
    slug: "networking-serialization",
    number: 3,
    group: "realtime",
    title: {
      en: "Network layer and binary serialisation",
      es: "Capa de red y serialización binaria",
    },
    tagline: {
      en: "Reliable and unreliable channels, compact messages, typed APIs.",
      es: "Canales fiables y no fiables, mensajes compactos, APIs tipadas.",
    },
    problem: {
      en: "Not every message matters equally. A connection handshake must always arrive; a position from three ticks ago is worthless the moment it is late.",
      es: "No todos los mensajes importan igual. Un saludo de conexión debe llegar siempre; una posición de hace tres ticks no vale nada en cuanto se retrasa.",
    },
    design: {
      en: [
        "UDP transport with reliable and unreliable channels, separating what must always arrive (connection, settings, events) from what expires (positions).",
        "Compact binary messages rather than text formats on the hot path.",
        "For platform services, typed gRPC APIs with Protobuf schemas shared between server and clients.",
      ],
      es: [
        "Transporte UDP con canales fiables y no fiables, separando lo que debe llegar siempre (conexión, ajustes, eventos) de lo que caduca (posiciones).",
        "Mensajes binarios compactos en lugar de formatos de texto en la ruta crítica.",
        "En servicios de plataforma, APIs gRPC tipadas con esquemas Protobuf compartidos entre servidor y clientes.",
      ],
    },
    evidence: {
      en: "Same repository (the Networking module: client/server abstractions and LiteNetLib adapters). Track record: a company-standard gRPC API at a world-scale AR game studio (â50 % boilerplate); a JSONâProtobuf migration across a mobile studio’s entire catalogue, measured at â30 % network load and â60 % deserialisation time; a Java gRPC server for an application of my own.",
      es: "Mismo repositorio (módulo Networking: abstracciones cliente/servidor y adaptadores LiteNetLib). Trayectoria: API gRPC estándar de la compañía en un estudio de juegos AR a escala mundial (−50 % de código repetitivo); migración JSON→Protobuf en todo el catálogo de un estudio móvil, medida en −30 % de carga de red y −60 % de tiempo de deserialización; servidor gRPC en Java para una aplicación propia.",
    },
    links: [
      {
        label: { en: "Source code", es: "Código fuente" },
        href: "https://github.com/dcasadevall/multiplayer-prototype",
      },
      {
        label: { en: "gRPC service (own app)", es: "Servicio gRPC (app propia)" },
        href: "https://github.com/dcasadevall/tabletop-combat-helper-grpc-api",
      },
    ],
    diagram: "networking",
  },
  {
    slug: "generation-pipeline",
    number: 4,
    group: "ai",
    title: {
      en: "Orchestrated multimodal generation pipeline",
      es: "Pipeline de generación multimodal orquestado",
    },
    tagline: {
      en: "A topic becomes narrated, illustrated video in minutes: streamed as it is built.",
      es: "Un tema se convierte en vídeo narrado e ilustrado en minutos, servido mientras se construye.",
    },
    problem: {
      en: "Turning a topic, a document or a book into a finished audiovisual piece touches a dozen models and takes minutes. Users will not watch a spinner for that long, and one changed sentence must not re-render everything.",
      es: "Convertir un tema, un documento o un libro en una pieza audiovisual acabada implica una docena de modelos y tarda minutos. Nadie mira un spinner tanto tiempo, y cambiar una frase no puede obligar a renderizarlo todo otra vez.",
    },
    design: {
      en: [
        "Three chained phases: structure (classify the topic, build an outline), content (a script per segment, through the factual gate), assets and render (image and voice generated in parallel per segment).",
        "The whole run is served to the client as a single SSE stream with per-phase and per-segment events, so progress shown is real progress.",
        "Rendering runs on a stateless fleet of Go services: any machine can encode any clip.",
        "Clips are reused by content hash: quality is part of the hash, so changing one segment leaves the others untouched.",
        "Long tasks run as durable flows with retries and resumption.",
      ],
      es: [
        "Tres fases encadenadas: estructura (clasificar el tema, construir el esquema), contenido (un guion por segmento, que pasa por la puerta factual) y activos y render (imagen y voz generadas en paralelo por segmento).",
        "Toda la ejecución se sirve al cliente como un único flujo SSE con eventos por fase y por segmento, de modo que el progreso mostrado es progreso real.",
        "El render corre en una flota de servicios Go sin estado: cualquier máquina puede codificar cualquier clip.",
        "Los clips se reutilizan por hash de contenido -la calidad forma parte del hash-, así que cambiar un segmento no vuelve a renderizar los demás.",
        "Las tareas largas corren como flujos durables con reintentos y reanudación.",
      ],
    },
    evidence: {
      en: "My design, in production since 2025 on a generative-learning platform (US): tens of thousands of video segments generated, apps published on the App Store and Google Play, separate dev/staging/production environments. The orchestration and streaming pattern is published as segment-stream, a clean-room reference implementation that runs the whole flow offline with no API keys. Track record: a secure video-streaming platform built earlier in my career.",
      es: "Diseño propio, en producción desde 2025 en una plataforma de aprendizaje generativo (EE. UU.): decenas de miles de segmentos de vídeo generados, apps publicadas en App Store y Google Play, entornos dev/staging/producción separados. El patrón de orquestación y streaming está publicado como segment-stream, una implementación de referencia escrita desde cero que ejecuta todo el flujo sin conexión y sin claves de API. Trayectoria: plataforma de streaming de vídeo seguro construida antes en mi carrera.",
    },
    links: [
      {
        label: { en: "Source code", es: "Código fuente" },
        href: "https://github.com/dcasadevall/segment-stream",
      },
    ],
    diagram: "pipeline",
  },
  {
    slug: "factual-gate",
    number: 5,
    group: "ai",
    title: {
      en: "Two-pass factual correction gate",
      es: "Puerta de corrección factual en dos pasadas",
    },
    tagline: {
      en: "Catch the false claim before it becomes an immutable segment.",
      es: "Detectar la afirmación falsa antes de que sea un segmento inmutable.",
    },
    problem: {
      en: "A generative system that teaches cannot publish confident falsehoods. But a correction pass that rewrites too freely, or that blocks on every doubt, is worse than the problem it solves.",
      es: "Un sistema generativo que enseña no puede publicar falsedades con aplomo. Pero una pasada de corrección que reescribe en exceso, o que se bloquea ante cualquier duda, es peor que el problema que resuelve.",
    },
    design: {
      en: [
        "Detection: an independent model classifies problems against a closed taxonomy of six classes, false fact, wrong figure, misattribution, anachronism, unverifiable claim, misleading frame.",
        "Repair: a minimal rewrite of only the affected sentences.",
        "The repair is rejected if it changes more than 20 % of the length, or if it introduces new problems.",
        "On doubt the gate fails open: it keeps the original and logs the incident, so production is never blocked by the safety net.",
        "For time-sensitive topics, generation runs with live search and the provenance of each claim is stored.",
      ],
      es: [
        "Detección: un modelo independiente clasifica los problemas según una taxonomía cerrada de seis clases, hecho falso, cifra incorrecta, atribución errónea, anacronismo, afirmación no verificable y marco engañoso.",
        "Reparación: reescritura mínima solo de las frases afectadas.",
        "La reparación se rechaza si altera más del 20 % de la longitud o si introduce problemas nuevos.",
        "Ante la duda, la puerta falla abierta: conserva el original y registra el incidente, para que la red de seguridad nunca bloquee la producción.",
        "En temas sensibles al tiempo, la generación se hace con búsqueda en vivo y se guarda la procedencia de cada afirmación.",
      ],
    },
    evidence: {
      en: "My design, in production since 2025 on the same platform, with a correction log operators can inspect.",
      es: "Diseño propio, en producción desde 2025 en la misma plataforma, con un registro de correcciones consultable por los operadores.",
    },
    links: [],
    diagram: "factual-gate",
  },
  {
    slug: "evaluation-lab",
    number: 6,
    group: "ai",
    title: {
      en: "Self-improving evaluation lab",
      es: "Laboratorio de evaluación auto-mejorante",
    },
    tagline: {
      en: "Generate, judge, rewrite the prompt, run it again: without a human in every loop.",
      es: "Generar, juzgar, reescribir el prompt y volver a ejecutar: sin un humano en cada vuelta.",
    },
    problem: {
      en: "Prompt quality decays and drifts, and tuning it by hand does not scale. Tuning it automatically risks overfitting to whatever you measured.",
      es: "La calidad de los prompts se degrada y deriva, y ajustarla a mano no escala. Ajustarla automáticamente arriesga sobreajustarla a lo que mediste.",
    },
    design: {
      en: [
        "Content is generated for a set of scoring topics using prompt version N.",
        "An independent judge model grades it against a rubric: deliberately a different model from the generator.",
        "A third step rewrites the prompt from the observed failures, and the loop runs again.",
        "The loop stops on a quality threshold, on lack of improvement, or at a maximum number of rounds.",
        "A separate set of probe topics guards against the prompt overfitting to the scoring topics.",
        "Rewritten prompts are stored as versioned candidates and reach production only by human promotion.",
      ],
      es: [
        "Se genera contenido para un conjunto de temas de puntuación con la versión N del prompt.",
        "Un modelo juez independiente lo califica contra una rúbrica: deliberadamente un modelo distinto del generador.",
        "Un tercer paso reescribe el prompt a partir de los fallos observados y el bucle vuelve a ejecutarse.",
        "El bucle termina por umbral de calidad, por falta de mejora o por número máximo de rondas.",
        "Un conjunto separado de temas de sondeo evita que el prompt se sobreajuste a los temas de puntuación.",
        "Los prompts reescritos se guardan como candidatos versionados y solo llegan a producción con promoción humana.",
      ],
    },
    evidence: {
      en: "My design, in production since 2025 on the same platform: prompt version history and evaluation rounds are inspectable by operators.",
      es: "Diseño propio, en producción desde 2025 en la misma plataforma: el historial de versiones de prompt y de rondas de evaluación es consultable por los operadores.",
    },
    links: [],
    diagram: "eval-loop",
  },
  {
    slug: "provider-registry",
    number: 7,
    group: "ai",
    title: {
      en: "Provider-agnostic AI registry and composition dedup",
      es: "Registro agnóstico de proveedores de IA y deduplicación por composición",
    },
    tagline: {
      en: "Swapping models is a config change; identical compositions share every render.",
      es: "Cambiar de modelo es un cambio de configuración; las composiciones idénticas comparten cada render.",
    },
    problem: {
      en: "Model providers change prices, quality and availability constantly. A product wired directly to one of them is hostage to it, and pays again for content it has already produced.",
      es: "Los proveedores de modelos cambian precios, calidad y disponibilidad constantemente. Un producto acoplado a uno de ellos queda rehén, y paga dos veces por contenido que ya produjo.",
    },
    design: {
      en: [
        "Every capability: language, image, voice, render, motion, segmentation, vectors, is reached through an interface of my own, with a real/mock pair per provider.",
        "Models are named as provider:model strings, so moving from Gemini to GPT or Claude is a configuration change rather than a code change.",
        "Load tests run against the mocks, at no inference cost.",
        "Generated content is indexed by its canonical composition tuple, voice, visual style, teaching style, language, not by 'persona'.",
        "Two configurations that match on that tuple share all their renders, so the marginal cost of generation falls as the catalogue grows.",
      ],
      es: [
        "Cada capacidad -lenguaje, imagen, voz, render, movimiento, segmentación, vectores- se accede a través de una interfaz propia, con un par real/simulado por proveedor.",
        "Los modelos se designan como cadenas proveedor:modelo, de modo que pasar de Gemini a GPT o Claude es un cambio de configuración y no de código.",
        "Las pruebas de carga se ejecutan contra los simulados, sin coste de inferencia.",
        "El contenido generado se indexa por su tupla canónica de composición -voz, estilo visual, estilo docente, idioma- y no por «persona».",
        "Dos configuraciones que coincidan en esa tupla comparten todos sus renders, de modo que el coste marginal de generación baja a medida que crece el catálogo.",
      ],
    },
    evidence: {
      en: "My design, in production since 2025 on the same platform. Track record: a C# game engine built on inversion of control and interface-driven architecture, used across a mobile studio’s entire catalogue; a published dependency-injection game template.",
      es: "Diseño propio, en producción desde 2025 en la misma plataforma. Trayectoria: motor de juego en C# con inversión de control y arquitectura por interfaces, usado en todo el catálogo de un estudio móvil; plantilla de juego con inyección de dependencias publicada.",
    },
    links: [
      {
        label: { en: "DI game template", es: "Plantilla de juego con DI" },
        href: "https://github.com/dcasadevall/hackathon-game-template",
      },
    ],
    diagram: "registry",
  },

  {
    slug: "depth-parallax",
    number: 8,
    group: "ai",
    title: {
      en: "2.5D camera movement from a single still",
      es: "Movimiento de cámara 2.5D a partir de una sola imagen",
    },
    tagline: {
      en: "Real depth and motion from one picture: no shoot, no 3D model, negligible render cost.",
      es: "Profundidad y movimiento reales a partir de una imagen fija: sin rodaje, sin modelado 3D, a coste de render despreciable.",
    },
    problem: {
      en: "A generated still is static. Warping its pixels with a depth map is the obvious fix and is structurally incapable of the effect: a warp can only move pixels that already exist, so when the foreground shifts there is nothing to put in the gap, and the edge smears and tears. The published work reaches the same conclusion and resorts to point clouds and inpainting.",
      es: "Una imagen fija generada es estática. Desplazar sus píxeles con un mapa de profundidad es la solución evidente y es estructuralmente incapaz de lograr el efecto: un desplazamiento solo mueve píxeles que ya existen, así que cuando el primer plano se mueve no hay nada que poner en el hueco, y el borde se estira y se desgarra. La literatura publicada llega a la misma conclusión y recurre a nubes de puntos y repintado.",
    },
    design: {
      en: [
        "Estimate depth per pixel from the single view.",
        "Cluster the depth histogram into planes, with the boundaries derived from each image rather than from fixed rules: on a headland scene the figure sits between the near rocks and the far ridge, so any fixed threshold puts the wrong things together.",
        "Segment the subject precisely, by silhouette rather than by depth band.",
        "Inpaint the subject out of the backing plate, so the background it uncovers actually exists.",
        "Composite the layers at rates proportional to depth: every layer moves rigidly and nothing tears.",
      ],
      es: [
        "Estimar la profundidad por píxel a partir de la vista única.",
        "Agrupar el histograma de profundidad en planos, con los límites derivados de cada imagen y no de reglas fijas: en una escena de acantilado la figura queda entre las rocas cercanas y la cresta lejana, así que cualquier umbral fijo junta lo que no debe.",
        "Segmentar el sujeto con precisión, por silueta y no por banda de profundidad.",
        "Repintar el sujeto fuera de la placa de fondo, para que el fondo que descubre exista de verdad.",
        "Componer las capas a velocidades proporcionales a su profundidad: cada capa se mueve rígidamente y nada se rasga.",
      ],
    },
    evidence: {
      en: "My own technology, developed from scratch and not published. The know-how is in the parameters: which images admit parallax at all (depth separation, a solid silhouette, room to move) and where to cut the planes. There is an interactive demo where the camera is your pointer, and the same camera move runs per segment inside the text-to-video service.",
      es: "Tecnología propia, desarrollada desde cero y no publicada. El conocimiento está en los parámetros: qué imágenes admiten paralaje (separación de profundidad, silueta sólida, espacio para moverse) y dónde cortar los planos. Hay una demo interactiva en la que la cámara es tu cursor, y ese mismo movimiento se aplica por segmento dentro del servicio de texto a vídeo.",
    },
    links: [
      {
        label: { en: "Interactive demo", es: "Demo interactiva" },
        href: "/en/demos/parallax",
      },
      {
        label: { en: "Inside text to video", es: "Dentro de texto a vídeo" },
        href: "/en/demos/segments",
      },
    ],
    diagram: "depth-parallax",
    badge: { en: "Proprietary", es: "Tecnología propia" },
  },
];

export function getComponent(slug: string) {
  return components.find((c) => c.slug === slug);
}
