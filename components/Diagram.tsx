import type { Lang } from "@/lib/i18n";

/**
 * Diagrams for the eight components, redrawn from Anexo A3 so they inherit the
 * page theme: strokes use currentColor, accents use the --accent token, and no
 * colour is baked in. Each is viewBox-scaled and scrolls horizontally on narrow
 * screens via the wrapper in the page.
 */

type Props = { name: string; lang: Lang };

const L = (en: string, es: string) => ({ en, es });

function Defs() {
  return (
    <defs>
      <marker
        id="arrowhead"
        markerWidth="8"
        markerHeight="8"
        refX="7"
        refY="4"
        orient="auto"
      >
        <path d="M0,0 L8,4 L0,8 z" fill="currentColor" />
      </marker>
    </defs>
  );
}

const boxCls = "fill-[var(--surface)] stroke-[var(--line-strong)]";
const accentCls = "fill-[var(--accent-soft)] stroke-[var(--accent)]";
const textCls = "fill-[var(--fg)] text-[9px] [font-family:var(--font-sans)]";
const subCls = "fill-[var(--fg-muted)] text-[8px] [font-family:var(--font-sans)]";
const arrowCls = "stroke-[var(--line-strong)] text-[var(--line-strong)] fill-none";

export function Diagram({ name, lang }: Props) {
  switch (name) {
    case "server-authority":
      return (
        <svg viewBox="0 0 640 152" role="img" className="w-full min-w-[560px]">
          <title>
            {L(
              "Client predicts and reconciles; the authoritative server simulates at a fixed tick.",
              "El cliente predice y reconcilia; el servidor autoritativo simula a tick fijo.",
            )[lang]}
          </title>
          <Defs />
          <rect x="10" y="20" width="170" height="112" rx="8" className={accentCls} strokeWidth="1" />
          <text x="95" y="39" textAnchor="middle" className={textCls} fontWeight="700">
            {L("CLIENT", "CLIENTE")[lang]}
          </text>
          <rect x="22" y="49" width="146" height="23" rx="4" className={boxCls} strokeWidth="1" />
          <text x="95" y="64" textAnchor="middle" className={textCls}>
            {L("input → local prediction", "entrada → predicción local")[lang]}
          </text>
          <rect x="22" y="77" width="146" height="23" rx="4" className={boxCls} strokeWidth="1" />
          <text x="95" y="92" textAnchor="middle" className={textCls}>
            {L("input buffer (tick n..n+k)", "buffer de entradas (tick n..n+k)")[lang]}
          </text>
          <rect x="22" y="105" width="146" height="23" rx="4" className={boxCls} strokeWidth="1" />
          <text x="95" y="120" textAnchor="middle" className={textCls}>
            {L("reconciliation / rollback", "reconciliación / rollback")[lang]}
          </text>

          <rect x="460" y="20" width="170" height="112" rx="8" className={accentCls} strokeWidth="1" />
          <text x="545" y="39" textAnchor="middle" className={textCls} fontWeight="700">
            {L("AUTHORITATIVE SERVER", "SERVIDOR AUTORITATIVO")[lang]}
          </text>
          <rect x="472" y="49" width="146" height="23" rx="4" className={boxCls} strokeWidth="1" />
          <text x="545" y="64" textAnchor="middle" className={textCls}>
            {L("ECS simulation, fixed tick", "simulación ECS a tick fijo")[lang]}
          </text>
          <rect x="472" y="77" width="146" height="23" rx="4" className={boxCls} strokeWidth="1" />
          <text x="545" y="92" textAnchor="middle" className={textCls}>
            {L("input / shot validation", "validación de entradas")[lang]}
          </text>
          <rect x="472" y="105" width="146" height="23" rx="4" className={boxCls} strokeWidth="1" />
          <text x="545" y="120" textAnchor="middle" className={textCls}>
            {L("snapshot → per-entity delta", "snapshot → delta por entidad")[lang]}
          </text>

          <path d="M180,60 L456,60" className={arrowCls} strokeWidth="1" markerEnd="url(#arrowhead)" />
          <text x="318" y="54" textAnchor="middle" className={subCls}>
            {L("InputMessage (tick, input)", "InputMessage (tick, entrada)")[lang]}
          </text>
          <path d="M460,113 L184,113" className={arrowCls} strokeWidth="1" markerEnd="url(#arrowhead)" />
          <text x="318" y="107" textAnchor="middle" className={subCls}>
            {L("WorldDeltaMessage (tick, deltas)", "WorldDeltaMessage (tick, deltas)")[lang]}
          </text>
          <text x="320" y="144" textAnchor="middle" className={subCls}>
            {L(
              "other entities: interpolated between snapshots behind a fixed delay",
              "otras entidades: interpolación entre snapshots con retardo fijo",
            )[lang]}
          </text>
        </svg>
      );

    case "replication":
      return (
        <svg viewBox="0 0 640 122" role="img" className="w-full min-w-[560px]">
          <title>
            {L(
              "World, per-tick diff, binary serialiser, clients.",
              "Mundo, diff por tick, serializador binario, clientes.",
            )[lang]}
          </title>
          <Defs />
          <rect x="10" y="30" width="130" height="62" rx="8" className={accentCls} strokeWidth="1" />
          <text x="75" y="53" textAnchor="middle" className={textCls} fontWeight="700">
            {L("ECS world", "Mundo ECS")[lang]}
          </text>
          <text x="75" y="69" textAnchor="middle" className={subCls}>
            {L("entities = ids", "entidades = ids")[lang]}
          </text>
          <text x="75" y="81" textAnchor="middle" className={subCls}>
            {L("components = data", "componentes = datos")[lang]}
          </text>

          <rect x="190" y="30" width="130" height="62" rx="8" className={boxCls} strokeWidth="1" />
          <text x="255" y="53" textAnchor="middle" className={textCls} fontWeight="700">
            {L("Per-tick diff", "Diff por tick")[lang]}
          </text>
          <text x="255" y="69" textAnchor="middle" className={subCls}>
            {L("created / changed /", "creado / modificado /")[lang]}
          </text>
          <text x="255" y="81" textAnchor="middle" className={subCls}>
            {L("removed", "eliminado")[lang]}
          </text>

          <rect x="370" y="30" width="130" height="62" rx="8" className={boxCls} strokeWidth="1" />
          <text x="435" y="53" textAnchor="middle" className={textCls} fontWeight="700">
            {L("Binary serialiser", "Serializador binario")[lang]}
          </text>
          <text x="435" y="69" textAnchor="middle" className={subCls}>
            {L("type registry", "registro de tipos")[lang]}
          </text>
          <text x="435" y="81" textAnchor="middle" className={subCls}>
            {L("stable component ids", "ids estables")[lang]}
          </text>

          <rect x="550" y="30" width="80" height="62" rx="8" className={accentCls} strokeWidth="1" />
          <text x="590" y="57" textAnchor="middle" className={textCls} fontWeight="700">
            {L("Clients", "Clientes")[lang]}
          </text>
          <text x="590" y="73" textAnchor="middle" className={subCls}>
            {L("rebuild state", "reconstruyen")[lang]}
          </text>

          <path d="M140,61 L186,61" className={arrowCls} strokeWidth="1" markerEnd="url(#arrowhead)" />
          <path d="M320,61 L366,61" className={arrowCls} strokeWidth="1" markerEnd="url(#arrowhead)" />
          <path d="M500,61 L546,61" className={arrowCls} strokeWidth="1" markerEnd="url(#arrowhead)" />
          <text x="320" y="112" textAnchor="middle" className={subCls}>
            {L(
              "ClientTickSystem: estimates the server tick and leads inputs · full snapshot on connect",
              "ClientTickSystem: estima el tick del servidor y adelanta entradas · snapshot completo al conectar",
            )[lang]}
          </text>
        </svg>
      );

    case "networking":
      return (
        <svg viewBox="0 0 640 132" role="img" className="w-full min-w-[560px]">
          <title>
            {L(
              "Reliable and unreliable channels over UDP, plus typed gRPC for platform services.",
              "Canales fiables y no fiables sobre UDP, y gRPC tipado para servicios de plataforma.",
            )[lang]}
          </title>
          <Defs />
          <rect x="10" y="26" width="140" height="70" rx="8" className={accentCls} strokeWidth="1" />
          <text x="80" y="50" textAnchor="middle" className={textCls} fontWeight="700">
            {L("Game messages", "Mensajes de juego")[lang]}
          </text>
          <text x="80" y="67" textAnchor="middle" className={subCls}>
            {L("compact binary", "binario compacto")[lang]}
          </text>
          <text x="80" y="80" textAnchor="middle" className={subCls}>
            {L("typed APIs", "APIs tipadas")[lang]}
          </text>

          <rect x="220" y="14" width="200" height="44" rx="8" className={boxCls} strokeWidth="1" />
          <text x="320" y="32" textAnchor="middle" className={textCls} fontWeight="700">
            {L("Reliable channel", "Canal fiable")[lang]}
          </text>
          <text x="320" y="47" textAnchor="middle" className={subCls}>
            {L("connection · settings · events", "conexión · ajustes · eventos")[lang]}
          </text>

          <rect x="220" y="66" width="200" height="44" rx="8" className={boxCls} strokeWidth="1" />
          <text x="320" y="84" textAnchor="middle" className={textCls} fontWeight="700">
            {L("Unreliable channel", "Canal no fiable")[lang]}
          </text>
          <text x="320" y="99" textAnchor="middle" className={subCls}>
            {L("positions · state that expires", "posiciones · estado que caduca")[lang]}
          </text>

          <rect x="490" y="26" width="140" height="70" rx="8" className={accentCls} strokeWidth="1" />
          <text x="560" y="50" textAnchor="middle" className={textCls} fontWeight="700">
            {L("UDP transport", "Transporte UDP")[lang]}
          </text>
          <text x="560" y="67" textAnchor="middle" className={subCls}>
            LiteNetLib
          </text>
          <text x="560" y="80" textAnchor="middle" className={subCls}>
            {L("gRPC / Protobuf for services", "gRPC / Protobuf en servicios")[lang]}
          </text>

          <path d="M150,45 L216,36" className={arrowCls} strokeWidth="1" markerEnd="url(#arrowhead)" />
          <path d="M150,76 L216,88" className={arrowCls} strokeWidth="1" markerEnd="url(#arrowhead)" />
          <path d="M420,36 L486,45" className={arrowCls} strokeWidth="1" markerEnd="url(#arrowhead)" />
          <path d="M420,88 L486,76" className={arrowCls} strokeWidth="1" markerEnd="url(#arrowhead)" />
          <text x="320" y="126" textAnchor="middle" className={subCls}>
            {L(
              "measured in production: JSON → Protobuf, −30 % network load, −60 % deserialisation time",
              "medido en producción: JSON → Protobuf, −30 % de red, −60 % de deserialización",
            )[lang]}
          </text>
        </svg>
      );

    case "pipeline":
      return (
        <svg viewBox="0 0 640 152" role="img" className="w-full min-w-[560px]">
          <title>
            {L(
              "Structure, content, assets and render, streamed to the client over one SSE connection.",
              "Estructura, contenido, activos y render, servidos al cliente en un único flujo SSE.",
            )[lang]}
          </title>
          <Defs />
          <rect x="10" y="20" width="110" height="46" rx="8" className={boxCls} strokeWidth="1" />
          <text x="65" y="39" textAnchor="middle" className={textCls} fontWeight="700">
            {L("1. Structure", "1. Estructura")[lang]}
          </text>
          <text x="65" y="55" textAnchor="middle" className={subCls}>
            {L("classify · outline", "clasificar · esquema")[lang]}
          </text>

          <rect x="150" y="20" width="110" height="46" rx="8" className={boxCls} strokeWidth="1" />
          <text x="205" y="39" textAnchor="middle" className={textCls} fontWeight="700">
            {L("2. Content", "2. Contenido")[lang]}
          </text>
          <text x="205" y="55" textAnchor="middle" className={subCls}>
            {L("script → factual gate", "guion → puerta factual")[lang]}
          </text>

          <rect x="290" y="20" width="110" height="46" rx="8" className={boxCls} strokeWidth="1" />
          <text x="345" y="39" textAnchor="middle" className={textCls} fontWeight="700">
            {L("3. Assets", "3. Activos")[lang]}
          </text>
          <text x="345" y="55" textAnchor="middle" className={subCls}>
            {L("image ∥ voice", "imagen ∥ voz")[lang]}
          </text>

          <rect x="430" y="20" width="110" height="46" rx="8" className={accentCls} strokeWidth="1" />
          <text x="485" y="39" textAnchor="middle" className={textCls} fontWeight="700">
            {L("4. Render", "4. Render")[lang]}
          </text>
          <text x="485" y="55" textAnchor="middle" className={subCls}>
            {L("stateless Go fleet", "flota Go sin estado")[lang]}
          </text>

          <rect x="570" y="20" width="60" height="46" rx="8" className={boxCls} strokeWidth="1" />
          <text x="600" y="48" textAnchor="middle" className={textCls}>
            {L("Client", "Cliente")[lang]}
          </text>

          <path d="M120,43 L146,43" className={arrowCls} strokeWidth="1" markerEnd="url(#arrowhead)" />
          <path d="M260,43 L286,43" className={arrowCls} strokeWidth="1" markerEnd="url(#arrowhead)" />
          <path d="M400,43 L426,43" className={arrowCls} strokeWidth="1" markerEnd="url(#arrowhead)" />
          <path d="M540,43 L566,43" className={arrowCls} strokeWidth="1" markerEnd="url(#arrowhead)" />

          <rect x="150" y="92" width="390" height="42" rx="8" className={accentCls} strokeWidth="1" />
          <text x="345" y="110" textAnchor="middle" className={textCls} fontWeight="700">
            {L(
              "One SSE stream: per-phase and per-segment events",
              "Flujo SSE único: eventos por fase y por segmento",
            )[lang]}
          </text>
          <text x="345" y="125" textAnchor="middle" className={subCls}>
            {L(
              "durable flows (retry, resume) · clips reused by content hash",
              "flujos durables (reintento, reanudación) · clips reutilizados por hash",
            )[lang]}
          </text>
          <path d="M345,66 L345,88" className={arrowCls} strokeWidth="1" markerEnd="url(#arrowhead)" />
        </svg>
      );

    case "factual-gate":
      return (
        <svg viewBox="0 0 640 112" role="img" className="w-full min-w-[560px]">
          <title>
            {L(
              "Detection, then minimal repair, then an immutable segmenter; fails open on doubt.",
              "Detección, reparación mínima y segmentador inmutable; falla abierta ante la duda.",
            )[lang]}
          </title>
          <Defs />
          <rect x="10" y="30" width="100" height="46" rx="8" className={boxCls} strokeWidth="1" />
          <text x="60" y="57" textAnchor="middle" className={textCls}>
            {L("generated script", "guion generado")[lang]}
          </text>

          <rect x="150" y="30" width="120" height="46" rx="8" className={accentCls} strokeWidth="1" />
          <text x="210" y="49" textAnchor="middle" className={textCls} fontWeight="700">
            {L("Detection", "Detección")[lang]}
          </text>
          <text x="210" y="65" textAnchor="middle" className={subCls}>
            {L("6-class taxonomy", "taxonomía de 6 clases")[lang]}
          </text>

          <rect x="310" y="30" width="120" height="46" rx="8" className={accentCls} strokeWidth="1" />
          <text x="370" y="49" textAnchor="middle" className={textCls} fontWeight="700">
            {L("Repair", "Reparación")[lang]}
          </text>
          <text x="370" y="65" textAnchor="middle" className={subCls}>
            {L("minimal · ≤ 20 % change", "mínima · ≤ 20 % de cambio")[lang]}
          </text>

          <rect x="470" y="30" width="160" height="46" rx="8" className={boxCls} strokeWidth="1" />
          <text x="550" y="49" textAnchor="middle" className={textCls} fontWeight="700">
            {L("Immutable segmenter", "Segmentador inmutable")[lang]}
          </text>
          <text x="550" y="65" textAnchor="middle" className={subCls}>
            {L("literal text → segments", "texto literal → segmentos")[lang]}
          </text>

          <path d="M110,53 L146,53" className={arrowCls} strokeWidth="1" markerEnd="url(#arrowhead)" />
          <path d="M270,53 L306,53" className={arrowCls} strokeWidth="1" markerEnd="url(#arrowhead)" />
          <path d="M430,53 L466,53" className={arrowCls} strokeWidth="1" markerEnd="url(#arrowhead)" />
          <text x="320" y="100" textAnchor="middle" className={subCls}>
            {L(
              "repair rejected or model failure → keep the original and log it (fail-open)",
              "reparación rechazada o fallo del modelo → se conserva el original y se registra (fail-open)",
            )[lang]}
          </text>
        </svg>
      );

    case "eval-loop":
      return (
        <svg viewBox="0 0 640 122" role="img" className="w-full min-w-[560px]">
          <title>
            {L(
              "Generate, judge, rewrite the prompt, and loop until the threshold.",
              "Generar, juzgar, reescribir el prompt y repetir hasta el umbral.",
            )[lang]}
          </title>
          <Defs />
          <rect x="20" y="20" width="110" height="42" rx="8" className={boxCls} strokeWidth="1" />
          <text x="75" y="39" textAnchor="middle" className={textCls} fontWeight="700">
            {L("generate", "generar")[lang]}
          </text>
          <text x="75" y="54" textAnchor="middle" className={subCls}>
            {L("prompt vN", "prompt vN")[lang]}
          </text>

          <rect x="170" y="20" width="110" height="42" rx="8" className={accentCls} strokeWidth="1" />
          <text x="225" y="39" textAnchor="middle" className={textCls} fontWeight="700">
            {L("judge", "juez")[lang]}
          </text>
          <text x="225" y="54" textAnchor="middle" className={subCls}>
            {L("rubric · other model", "rúbrica · otro modelo")[lang]}
          </text>

          <rect x="320" y="20" width="110" height="42" rx="8" className={boxCls} strokeWidth="1" />
          <text x="375" y="39" textAnchor="middle" className={textCls} fontWeight="700">
            {L("rewrite prompt", "reescribir prompt")[lang]}
          </text>
          <text x="375" y="54" textAnchor="middle" className={subCls}>
            {L("from the failures", "a partir de los fallos")[lang]}
          </text>

          <rect x="470" y="20" width="150" height="42" rx="8" className={accentCls} strokeWidth="1" />
          <text x="545" y="39" textAnchor="middle" className={textCls} fontWeight="700">
            {L("candidate vN+1", "candidato vN+1")[lang]}
          </text>
          <text x="545" y="54" textAnchor="middle" className={subCls}>
            {L("human promotion", "promoción humana")[lang]}
          </text>

          <path d="M130,41 L166,41" className={arrowCls} strokeWidth="1" markerEnd="url(#arrowhead)" />
          <path d="M280,41 L316,41" className={arrowCls} strokeWidth="1" markerEnd="url(#arrowhead)" />
          <path d="M430,41 L466,41" className={arrowCls} strokeWidth="1" markerEnd="url(#arrowhead)" />
          <path d="M375,62 L375,86 L75,86 L75,64" className={arrowCls} strokeWidth="1" markerEnd="url(#arrowhead)" />
          <text x="320" y="106" textAnchor="middle" className={subCls}>
            {L(
              "re-run until threshold / no improvement / max rounds · probe topics kept separate from scoring topics",
              "re-ejecución hasta umbral / sin mejora / máx. rondas · temas de sondeo separados de los de puntuación",
            )[lang]}
          </text>
        </svg>
      );

    case "depth-parallax":
      // Anexo A3 §8, redrawn. The last two boxes are accented because they are
      // the two steps that make the effect possible: without the inpainted
      // plate there is nothing behind the subject to reveal, and without
      // depth-proportional layers the move is a pan rather than parallax.
      return (
        <svg viewBox="0 0 640 100" role="img" className="w-full min-w-[560px]">
          <title>
            {L(
              "One image becomes depth, then planes, then a subject cut out and its background repainted, then layers composited at different speeds.",
              "Una imagen se convierte en profundidad, luego en planos, luego en un sujeto recortado con su fondo repintado, y luego en capas compuestas a distintas velocidades.",
            )[lang]}
          </title>
          <Defs />

          <rect x="10" y="28" width="95" height="46" rx="8" className={boxCls} strokeWidth="1" />
          <text x="57" y="48" textAnchor="middle" className={textCls} fontWeight="700">
            {L("Image", "Imagen")[lang]}
          </text>
          <text x="57" y="63" textAnchor="middle" className={subCls}>
            {L("a single view", "una sola vista")[lang]}
          </text>

          <rect x="125" y="28" width="95" height="46" rx="8" className={boxCls} strokeWidth="1" />
          <text x="172" y="48" textAnchor="middle" className={textCls} fontWeight="700">
            {L("Depth", "Profundidad")[lang]}
          </text>
          <text x="172" y="63" textAnchor="middle" className={subCls}>
            {L("monocular estimate", "estimación monocular")[lang]}
          </text>

          <rect x="240" y="28" width="95" height="46" rx="8" className={boxCls} strokeWidth="1" />
          <text x="287" y="48" textAnchor="middle" className={textCls} fontWeight="700">
            {L("Planes", "Planos")[lang]}
          </text>
          <text x="287" y="63" textAnchor="middle" className={subCls}>
            {L("k-means on the histogram", "k-means del histograma")[lang]}
          </text>

          <rect x="355" y="28" width="95" height="46" rx="8" className={accentCls} strokeWidth="1" />
          <text x="402" y="48" textAnchor="middle" className={textCls} fontWeight="700">
            {L("Subject + repaint", "Sujeto + repintado")[lang]}
          </text>
          <text x="402" y="63" textAnchor="middle" className={subCls}>
            {L("uncovered background", "fondo descubierto")[lang]}
          </text>

          <rect x="470" y="28" width="160" height="46" rx="8" className={accentCls} strokeWidth="1" />
          <text x="550" y="48" textAnchor="middle" className={textCls} fontWeight="700">
            {L("Layered compositing", "Composición por capas")[lang]}
          </text>
          <text x="550" y="63" textAnchor="middle" className={subCls}>
            {L("speed ∝ depth · nothing tears", "velocidad ∝ profundidad · nada se rasga")[lang]}
          </text>

          <path d="M105,51 L121,51" className={arrowCls} strokeWidth="1" markerEnd="url(#arrowhead)" />
          <path d="M220,51 L236,51" className={arrowCls} strokeWidth="1" markerEnd="url(#arrowhead)" />
          <path d="M335,51 L351,51" className={arrowCls} strokeWidth="1" markerEnd="url(#arrowhead)" />
          <path d="M450,51 L466,51" className={arrowCls} strokeWidth="1" markerEnd="url(#arrowhead)" />
        </svg>
      );

    case "registry":
      return (
        <svg viewBox="0 0 640 104" role="img" className="w-full min-w-[560px]">
          <title>
            {L(
              "The product asks for a capability; the registry resolves it to a provider.",
              "El producto pide una capacidad; el registro la resuelve a un proveedor.",
            )[lang]}
          </title>
          <Defs />
          <rect x="10" y="25" width="150" height="52" rx="8" className={boxCls} strokeWidth="1" />
          <text x="85" y="46" textAnchor="middle" className={textCls} fontWeight="700">
            {L("Product", "Producto")[lang]}
          </text>
          <text x="85" y="63" textAnchor="middle" className={subCls}>
            {L('asks for "LLM", "image", "voice"', 'pide «LLM», «imagen», «voz»')[lang]}
          </text>

          <rect x="210" y="25" width="200" height="52" rx="8" className={accentCls} strokeWidth="1" />
          <text x="310" y="46" textAnchor="middle" className={textCls} fontWeight="700">
            {L("Provider registry", "Registro de proveedores")[lang]}
          </text>
          <text x="310" y="63" textAnchor="middle" className={subCls}>
            {L(
              "interface per capability · real / mock · provider:model",
              "interfaz por capacidad · real / mock · proveedor:modelo",
            )[lang]}
          </text>

          <rect x="460" y="25" width="170" height="52" rx="8" className={boxCls} strokeWidth="1" />
          <text x="545" y="46" textAnchor="middle" className={textCls} fontWeight="700">
            {L("Providers", "Proveedores")[lang]}
          </text>
          <text x="545" y="63" textAnchor="middle" className={subCls}>
            Google · OpenAI · Anthropic · …
          </text>

          <path d="M160,51 L206,51" className={arrowCls} strokeWidth="1" markerEnd="url(#arrowhead)" />
          <path d="M410,51 L456,51" className={arrowCls} strokeWidth="1" markerEnd="url(#arrowhead)" />
          <text x="320" y="96" textAnchor="middle" className={subCls}>
            {L(
              "content key = (voice, visual style, teaching style, language) → identical compositions share renders",
              "clave de contenido = (voz, estilo visual, estilo docente, idioma) → las composiciones idénticas comparten renders",
            )[lang]}
          </text>
        </svg>
      );

    default:
      return null;
  }
}
