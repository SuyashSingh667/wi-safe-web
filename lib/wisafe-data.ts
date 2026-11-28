import type { Lang } from "@/lib/i18n";

export type Localised = Record<Lang, string>;

export type LifecycleStage = {
  id: string;
  step: string;
  title: Localised;
  subtitle: Localised;
  items: Localised[];
  accent: string;
  note: Localised;
  pipeline: Array<{
    label: string;
    value: string;
    tone?: "neutral" | "good" | "warn" | "accent";
  }>;
};

export const LIFECYCLE_STAGES: LifecycleStage[] = [
  {
    id: "mobile",
    step: "01",
    title: { en: "Mobile Device", es: "Dispositivo Móvil" },
    subtitle: { en: "Android / iOS APIs", es: "APIs Android / iOS" },
    items: [
      { en: "Android Network & Wi-Fi Observers", es: "Observadores Wi-Fi y Red Android" },
      { en: "iOS Network Framework & Extension", es: "iOS Network Framework y Extension" },
      { en: "App Attest / DeviceCheck & Integrity", es: "App Attest / DeviceCheck e Integridad" },
      { en: "Permission & Background Capability", es: "Permisos y Capacidad en Segundo Plano" },
    ],
    accent: "#60A5FA",
    note: {
      en: "Deliberately does not assume Android and iOS expose the same network telemetry.",
      es: "No asume deliberadamente que Android e iOS expongan la misma telemetría de red.",
    },
    pipeline: [
      { label: "Platform", value: "Android & iOS APIs" },
      { label: "Attestation", value: "App Attest / DeviceCheck", tone: "good" },
      { label: "Permissions", value: "Location / Wi-Fi / VPN" },
      { label: "Parity Model", value: "Asymmetric by design", tone: "accent" },
      { label: "Output", value: "Normalized OS capabilities" },
    ],
  },
  {
    id: "observation",
    step: "02",
    title: { en: "Observation Engine", es: "Motor de Observación" },
    subtitle: { en: "The Eyes of the System", es: "Los Ojos del Sistema" },
    items: [
      { en: "Wi-Fi (SSID, BSSID, RSSI, Band, PMF)", es: "Wi-Fi (SSID, BSSID, RSSI, Banda, PMF)" },
      { en: "Connectivity & Wi-Fi ↔ Cellular Handoff", es: "Conectividad y Transición Wi-Fi ↔ Móvil" },
      { en: "Gateway, Local Topology & DNS Resolver", es: "Gateway, Topología Local y Resolvedor DNS" },
      { en: "Provenance: value + status + source", es: "Procedencia: valor + estado + fuente" },
    ],
    accent: "#34D399",
    note: {
      en: "Every observation retains provenance statuses: AVAILABLE, UNAVAILABLE, PERMISSION_DENIED, PLATFORM_UNSUPPORTED, NOT_APPLICABLE, COLLECTION_FAILED.",
      es: "Cada observación conserva su procedencia: AVAILABLE, UNAVAILABLE, PERMISSION_DENIED, PLATFORM_UNSUPPORTED, NOT_APPLICABLE, COLLECTION_FAILED.",
    },
    pipeline: [
      { label: "Wi-Fi Signal", value: "SSID, BSSID, RSSI, PMF" },
      { label: "Topology", value: "Gateway & DNS Resolver" },
      { label: "Transition", value: "Wi-Fi ↔ Cellular handoff" },
      { label: "Provenance", value: "AVAILABLE + Source", tone: "good" },
      { label: "Output", value: "Typed observation record", tone: "accent" },
    ],
  },
  {
    id: "performance",
    step: "03",
    title: { en: "Performance Engine", es: "Motor de Rendimiento" },
    subtitle: { en: "Connection Quality & Stability", es: "Calidad y Estabilidad de Conexión" },
    items: [
      { en: "Latency & Jitter", es: "Latencia y Jitter" },
      { en: "Packet Loss & Throughput", es: "Pérdida de Paquetes y Caudal" },
      { en: "Stability & Intermittent Drops", es: "Estabilidad y Cortes Intermitentes" },
      { en: "Context, Samples & Quality Metadata", es: "Contexto, Muestras y Metadatos de Calidad" },
    ],
    accent: "#FBBF24",
    note: {
      en: "Records endpoint, timestamp, network context, timeout/cancellation state, and measurement quality.",
      es: "Registra endpoint, marca temporal, contexto de red, estado de timeout/cancelación y calidad de medición.",
    },
    pipeline: [
      { label: "Latency & Jitter", value: "18 ms · ±2.4 ms", tone: "good" },
      { label: "Packet Loss", value: "0.2% across 50 probes" },
      { label: "Throughput", value: "Effective transfer rate" },
      { label: "Stability", value: "No intermittent drops", tone: "good" },
      { label: "Metadata", value: "Endpoint + Quality score", tone: "accent" },
    ],
  },
  {
    id: "security",
    step: "04",
    title: { en: "Security Analysis", es: "Análisis de Seguridad" },
    subtitle: { en: "Wi-Fi · DNS · TLS · Captive Portal", es: "Wi-Fi · DNS · TLS · Portal Cautivo" },
    items: [
      { en: "Wi-Fi Encryption, Auth & PMF", es: "Cifrado Wi-Fi, Autenticación y PMF" },
      { en: "DNS Resolver, Encrypted DNS & Anomalies", es: "Resolvedor DNS, DNS Cifrado y Anomalías" },
      { en: "TLS Version, Ciphers & Cert History", es: "Versión TLS, Cifrados e Historial de Certs" },
      { en: "Captive Portal Classifier (5 States)", es: "Clasificador de Portal Cautivo (5 Estados)" },
    ],
    accent: "#F87171",
    note: {
      en: "Produces granular security characteristics + evidence + confidence instead of binary SAFE / UNSAFE labels.",
      es: "Produce características granulares + evidencia + confianza en lugar de etiquetas binarias SAFE / UNSAFE.",
    },
    pipeline: [
      { label: "Wi-Fi", value: "WPA3 / PMF verified", tone: "good" },
      { label: "DNS", value: "Unexpected resolver shift", tone: "warn" },
      { label: "TLS", value: "Chain & hostname valid", tone: "good" },
      { label: "Captive Portal", value: "Suspicious redirect", tone: "warn" },
      { label: "Output", value: "Characteristics + Evidence", tone: "accent" },
    ],
  },
  {
    id: "identity",
    step: "05",
    title: { en: "Identity + History", es: "Identidad + Historial" },
    subtitle: { en: "Fingerprints · Baselines · Trust", es: "Huellas · Líneas Base · Confianza" },
    items: [
      { en: "Fingerprint & Identity Matcher", es: "Motor de Huella y Emparejamiento" },
      { en: "Behavioral Baseline ('What is normal?')", es: "Línea Base Conductual ('¿Qué es normal?')" },
      { en: "Change Detector & Deviation Alerts", es: "Detector de Cambios y Desviaciones" },
      { en: "Historical Trust Memory", es: "Memoria Histórica de Confianza" },
    ],
    accent: "#A78BFA",
    note: {
      en: "Identifies known networks, changed BSSID/security characteristics, baseline deviations, and identity inconsistencies.",
      es: "Identifica redes conocidas, cambios de BSSID/seguridad, desviaciones de línea base e inconsistencias de identidad.",
    },
    pipeline: [
      { label: "Fingerprint", value: "SSID + BSSID + Gateway" },
      { label: "Baseline", value: "Normal latency & DNS" },
      { label: "Change Detector", value: "BSSID + Security changed", tone: "warn" },
      { label: "Trust Memory", value: "Identity inconsistency", tone: "warn" },
      { label: "Output", value: "Baseline deviation event", tone: "accent" },
    ],
  },
  {
    id: "evidence",
    step: "06",
    title: { en: "Evidence + Assessment", es: "Evidencia + Evaluación" },
    subtitle: { en: "Explainable Reasoning", es: "Razonamiento Explicable" },
    items: [
      { en: "Evidence → Evidence-Backed Findings", es: "Evidencia → Hallazgos Respaldados" },
      { en: "Confidence Engine (First-Class Signal)", es: "Motor de Confianza (Señal de Primera Clase)" },
      { en: "Contextual Risk Engine", es: "Motor de Riesgo Contextual" },
      { en: "Recommendation & Policy Engine", es: "Motor de Recomendación y Políticas" },
    ],
    accent: "#2DD4BF",
    note: {
      en: "Confidence = Evidence quality + Signal consistency + Platform capability + Corroborating signals + Historical consistency.",
      es: "Confianza = Calidad de evidencia + Consistencia + Capacidad de plataforma + Señales corroborantes + Historial.",
    },
    pipeline: [
      { label: "Finding", value: "Network config changed" },
      { label: "Evidence", value: "BSSID + Security changed" },
      { label: "Confidence", value: "High (corroborated)", tone: "good" },
      { label: "Risk", value: "Elevated", tone: "warn" },
      { label: "Recommendation", value: "Avoid sensitive activity", tone: "accent" },
    ],
  },
  {
    id: "protection",
    step: "07",
    title: { en: "Protection", es: "Protección" },
    subtitle: { en: "Active Enforcement", es: "Protección Activa" },
    items: [
      { en: "Protected & Encrypted DNS", es: "DNS Protegido y Cifrado" },
      { en: "Malicious Domain & Phishing Blocking", es: "Bloqueo de Malware y Phishing" },
      { en: "VPN / Secure Tunnel & Kill Switch", es: "VPN / Túnel Seguro y Kill Switch" },
      { en: "Automatic Policy-Driven Protection", es: "Protección Automática Basada en Políticas" },
    ],
    accent: "#38BDF8",
    note: {
      en: "Transitions from detection to protection while respecting iOS Network Extension entitlements and Android VPN APIs.",
      es: "Pasa de detección a protección respetando las restricciones de iOS Network Extension y APIs VPN de Android.",
    },
    pipeline: [
      { label: "Protected DNS", value: "Encrypted DoH / DoT", tone: "good" },
      { label: "Filtering", value: "Phishing & trackers blocked", tone: "good" },
      { label: "Secure Tunnel", value: "Policy-triggered VPN" },
      { label: "Kill Switch", value: "Active fail-closed guard", tone: "accent" },
      { label: "Mode", value: "Balanced / Max Protection" },
    ],
  },
  {
    id: "intelligence",
    step: "08",
    title: { en: "Continuous Intelligence", es: "Inteligencia Continua" },
    subtitle: { en: "Sessions · Reputation · Reassess", es: "Sesiones · Reputación · Reevaluar" },
    items: [
      { en: "Security Session Temporal Modeling", es: "Modelado Temporal de Sesiones de Seguridad" },
      { en: "Network Reputation Layer", es: "Capa de Reputación de Red" },
      { en: "External Threat Intelligence Feeds", es: "Fuentes Externas de Threat Intelligence" },
      { en: "Anomaly Correlation → REASSESS Loop", es: "Correlación de Anomalías → Bucle REEVALUAR" },
    ],
    accent: "#C084FC",
    note: {
      en: "Models activity as evolving security sessions and feeds continuous reassessment back to the Mobile Device layer.",
      es: "Modela la actividad como sesiones evolutivas y retroalimenta la reevaluación continua al dispositivo.",
    },
    pipeline: [
      { label: "Sessions", value: "Temporal state tracking" },
      { label: "Reputation", value: "Historical trust score", tone: "good" },
      { label: "Threat Intel", value: "External feed correlation" },
      { label: "Anomalies", value: "Cross-layer correlation", tone: "warn" },
      { label: "Loop", value: "REASSESS → Stage 01", tone: "accent" },
    ],
  },
];

export type ComparisonCategory =
  | "all"
  | "observation"
  | "security"
  | "performance"
  | "reasoning"
  | "protection";

export type ComparisonRow = {
  capability: Localised;
  category: Exclude<ComparisonCategory, "all">;
  wiSafe: Localised;
  fing: Localised;
  netSpot: Localised;
  warp: Localised;
  googleVpn: Localised;
};

export const COMPARISON_ROWS: ComparisonRow[] = [
  {
    category: "observation",
    capability: { en: "Wi-Fi / network observation", es: "Observación Wi-Fi / red" },
    wiSafe: { en: "Core", es: "Núcleo" },
    fing: { en: "Strong", es: "Fuerte" },
    netSpot: { en: "Very strong", es: "Muy fuerte" },
    warp: { en: "Limited", es: "Limitado" },
    googleVpn: { en: "Limited", es: "Limitado" },
  },
  {
    category: "observation",
    capability: { en: "Wi-Fi radio characteristics", es: "Características de radio Wi-Fi" },
    wiSafe: { en: "Core", es: "Núcleo" },
    fing: { en: "Yes", es: "Sí" },
    netSpot: { en: "Very strong", es: "Muy fuerte" },
    warp: { en: "No", es: "No" },
    googleVpn: { en: "No", es: "No" },
  },
  {
    category: "observation",
    capability: { en: "Signal / RSSI / channel / band analysis", es: "Análisis señal / RSSI / canal / banda" },
    wiSafe: { en: "Core", es: "Núcleo" },
    fing: { en: "Yes", es: "Sí" },
    netSpot: { en: "Core", es: "Núcleo" },
    warp: { en: "No", es: "No" },
    googleVpn: { en: "No", es: "No" },
  },
  {
    category: "observation",
    capability: { en: "Connected-device discovery", es: "Descubrimiento de dispositivos" },
    wiSafe: { en: "Core", es: "Núcleo" },
    fing: { en: "Very strong", es: "Muy fuerte" },
    netSpot: { en: "Limited", es: "Limitado" },
    warp: { en: "No", es: "No" },
    googleVpn: { en: "No", es: "No" },
  },
  {
    category: "observation",
    capability: { en: "Network identity / fingerprinting", es: "Identidad de red / fingerprinting" },
    wiSafe: { en: "Core", es: "Núcleo" },
    fing: { en: "Partial", es: "Parcial" },
    netSpot: { en: "Partial", es: "Parcial" },
    warp: { en: "No", es: "No" },
    googleVpn: { en: "No", es: "No" },
  },
  {
    category: "observation",
    capability: { en: "Historical network identity", es: "Identidad histórica de red" },
    wiSafe: { en: "Core", es: "Núcleo" },
    fing: { en: "Some history", es: "Algo de historial" },
    netSpot: { en: "Survey / history", es: "Encuesta / historial" },
    warp: { en: "No", es: "No" },
    googleVpn: { en: "No", es: "No" },
  },
  {
    category: "observation",
    capability: { en: "Gateway observation", es: "Observación de gateway" },
    wiSafe: { en: "Core", es: "Núcleo" },
    fing: { en: "Some", es: "Algo" },
    netSpot: { en: "Limited", es: "Limitado" },
    warp: { en: "No", es: "No" },
    googleVpn: { en: "No", es: "No" },
  },
  {
    category: "security",
    capability: { en: "DNS anomaly detection", es: "Detección de anomalías DNS" },
    wiSafe: { en: "Core", es: "Núcleo" },
    fing: { en: "Limited", es: "Limitado" },
    netSpot: { en: "No", es: "No" },
    warp: { en: "Protection-focused", es: "Enfocado a protección" },
    googleVpn: { en: "No", es: "No" },
  },
  {
    category: "security",
    capability: { en: "TLS security analysis", es: "Análisis de seguridad TLS" },
    wiSafe: { en: "Core", es: "Núcleo" },
    fing: { en: "Limited", es: "Limitado" },
    netSpot: { en: "No", es: "No" },
    warp: { en: "Infra / protocol focused", es: "Enfocado a protocolo" },
    googleVpn: { en: "No", es: "No" },
  },
  {
    category: "security",
    capability: { en: "Captive-portal analysis", es: "Análisis de portal cautivo" },
    wiSafe: { en: "Core", es: "Núcleo" },
    fing: { en: "Partial", es: "Parcial" },
    netSpot: { en: "No", es: "No" },
    warp: { en: "No", es: "No" },
    googleVpn: { en: "No", es: "No" },
  },
  {
    category: "performance",
    capability: { en: "Latency measurement", es: "Medición de latencia" },
    wiSafe: { en: "Core", es: "Núcleo" },
    fing: { en: "Yes", es: "Sí" },
    netSpot: { en: "Some", es: "Algo" },
    warp: { en: "Performance-related", es: "Relacionado" },
    googleVpn: { en: "Limited", es: "Limitado" },
  },
  {
    category: "performance",
    capability: { en: "Jitter measurement", es: "Medición de jitter" },
    wiSafe: { en: "Core", es: "Núcleo" },
    fing: { en: "Limited", es: "Limitado" },
    netSpot: { en: "No", es: "No" },
    warp: { en: "No", es: "No" },
    googleVpn: { en: "No", es: "No" },
  },
  {
    category: "performance",
    capability: { en: "Packet-loss measurement", es: "Medición de pérdida de paquetes" },
    wiSafe: { en: "Core", es: "Núcleo" },
    fing: { en: "Limited", es: "Limitado" },
    netSpot: { en: "No", es: "No" },
    warp: { en: "No", es: "No" },
    googleVpn: { en: "No", es: "No" },
  },
  {
    category: "performance",
    capability: { en: "Throughput measurement", es: "Medición de caudal" },
    wiSafe: { en: "Core", es: "Núcleo" },
    fing: { en: "Strong", es: "Fuerte" },
    netSpot: { en: "Yes", es: "Sí" },
    warp: { en: "Some", es: "Algo" },
    googleVpn: { en: "Limited", es: "Limitado" },
  },
  {
    category: "performance",
    capability: { en: "Performance history / baselines", es: "Historial y líneas base de rendimiento" },
    wiSafe: { en: "Core", es: "Núcleo" },
    fing: { en: "Yes", es: "Sí" },
    netSpot: { en: "Survey-oriented", es: "Orientado a encuestas" },
    warp: { en: "Limited", es: "Limitado" },
    googleVpn: { en: "No", es: "No" },
  },
  {
    category: "reasoning",
    capability: { en: "Security evidence model", es: "Modelo de evidencia de seguridad" },
    wiSafe: { en: "Core architecture", es: "Arquitectura núcleo" },
    fing: { en: "Security findings", es: "Hallazgos" },
    netSpot: { en: "Diagnostics", es: "Diagnósticos" },
    warp: { en: "Security / protection", es: "Seguridad / protección" },
    googleVpn: { en: "Protection", es: "Protección" },
  },
  {
    category: "reasoning",
    capability: { en: "Multi-signal risk reasoning", es: "Razonamiento de riesgo multiseñal" },
    wiSafe: { en: "Core", es: "Núcleo" },
    fing: { en: "Partial", es: "Parcial" },
    netSpot: { en: "No", es: "No" },
    warp: { en: "No", es: "No" },
    googleVpn: { en: "No", es: "No" },
  },
  {
    category: "reasoning",
    capability: { en: "Context-aware network trust", es: "Confianza de red contextual" },
    wiSafe: { en: "Core", es: "Núcleo" },
    fing: { en: "Partial", es: "Parcial" },
    netSpot: { en: "No", es: "No" },
    warp: { en: "No", es: "No" },
    googleVpn: { en: "No", es: "No" },
  },
  {
    category: "reasoning",
    capability: { en: "Recommendations based on evidence", es: "Recomendaciones basadas en evidencia" },
    wiSafe: { en: "Core", es: "Núcleo" },
    fing: { en: "Yes", es: "Sí" },
    netSpot: { en: "Troubleshooting", es: "Resolución de fallos" },
    warp: { en: "Protection / policy", es: "Protección / política" },
    googleVpn: { en: "Limited", es: "Limitado" },
  },
  {
    category: "protection",
    capability: { en: "Protected DNS", es: "DNS Protegido" },
    wiSafe: { en: "Yes", es: "Sí" },
    fing: { en: "Some", es: "Algo" },
    netSpot: { en: "No", es: "No" },
    warp: { en: "Very strong", es: "Muy fuerte" },
    googleVpn: { en: "No", es: "No" },
  },
  {
    category: "protection",
    capability: { en: "Malicious-domain blocking", es: "Bloqueo de dominios maliciosos" },
    wiSafe: { en: "Yes", es: "Sí" },
    fing: { en: "Security features", es: "Funciones de seguridad" },
    netSpot: { en: "No", es: "No" },
    warp: { en: "Very strong", es: "Muy fuerte" },
    googleVpn: { en: "Limited / adjacent", es: "Limitado / adyacente" },
  },
  {
    category: "protection",
    capability: { en: "VPN / secure tunnel", es: "VPN / túnel seguro" },
    wiSafe: { en: "Yes", es: "Sí" },
    fing: { en: "Limited", es: "Limitado" },
    netSpot: { en: "No", es: "No" },
    warp: { en: "Core", es: "Núcleo" },
    googleVpn: { en: "Core", es: "Núcleo" },
  },
  {
    category: "protection",
    capability: { en: "Kill switch", es: "Kill switch" },
    wiSafe: { en: "Yes", es: "Sí" },
    fing: { en: "Limited / none", es: "Limitado / sin equiv." },
    netSpot: { en: "No", es: "No" },
    warp: { en: "Architecture dependent", es: "Dependiente de arq." },
    googleVpn: { en: "VPN protection", es: "Protección VPN" },
  },
  {
    category: "protection",
    capability: { en: "Automatic protection", es: "Protección automática" },
    wiSafe: { en: "Core goal", es: "Objetivo núcleo" },
    fing: { en: "Strong (network-control)", es: "Fuerte (control de red)" },
    netSpot: { en: "No", es: "No" },
    warp: { en: "Strong", es: "Fuerte" },
    googleVpn: { en: "Limited", es: "Limitado" },
  },
  {
    category: "reasoning",
    capability: { en: "Continuous reassessment", es: "Reevaluación continua" },
    wiSafe: { en: "Core", es: "Núcleo" },
    fing: { en: "Yes (monitoring)", es: "Sí (monitoreo)" },
    netSpot: { en: "Limited", es: "Limitado" },
    warp: { en: "Policy-oriented", es: "Orientado a políticas" },
    googleVpn: { en: "Limited", es: "Limitado" },
  },
  {
    category: "reasoning",
    capability: { en: "Cross-layer correlation", es: "Correlación entre capas" },
    wiSafe: { en: "Core differentiator", es: "Diferenciador núcleo" },
    fing: { en: "Limited", es: "Limitado" },
    netSpot: { en: "Wi-Fi-centric", es: "Centrado en Wi-Fi" },
    warp: { en: "Network-sec-centric", es: "Centrado en seg. red" },
    googleVpn: { en: "Device-sec-centric", es: "Centrado en seg. disp." },
  },
];

export type PillarSubsystem = {
  title: Localised;
  components: string[];
  summary: Localised;
  tags: string[];
};

export type PillarDetail = {
  num: string;
  name: Localised;
  stack: string[];
  desc: Localised;
  details: Localised;
  badge?: Localised;
  highlights: string[];
  align: "left" | "right";
  section: "project1" | "project2" | "project3" | "project4";
  subsystems: PillarSubsystem[];
};

export const PILLARS: PillarDetail[] = [
  {
    num: "01",
    name: {
      en: "Platform Observation & Network Identity",
      es: "Observación de Plataforma e Identidad de Red",
    },
    stack: [
      "Android & iOS Adapters",
      "Observation Normalizer",
      "Provenance Tracking",
      "Fingerprint Engine",
      "Baseline Engine",
      "Trust Memory",
    ],
    desc: {
      en: "The eyes and memory of WI-Safe. Captures Wi-Fi, topology, DNS, and connectivity telemetry with strict provenance while fingerprinting networks against historical baselines.",
      es: "Los ojos y la memoria de WI-Safe. Captura telemetría Wi-Fi, topología, DNS y conectividad con procedencia estricta y compara huellas contra líneas base.",
    },
    details: {
      en: "Android and iOS expose fundamentally different network APIs. WI-Safe's Platform Layer adapts to each OS without assuming parity, tracking App Attest / DeviceCheck, Android integrity, permissions, and background limits. Every observation retains value, status (AVAILABLE, UNAVAILABLE, PERMISSION_DENIED, PLATFORM_UNSUPPORTED, NOT_APPLICABLE, COLLECTION_FAILED), and source before feeding the Fingerprint Engine, Baseline Engine, Change Detector, and Network Reputation layer.",
      es: "Android e iOS exponen APIs de red fundamentalmente distintas. La capa de plataforma se adapta a cada SO sin asumir paridad, rastreando App Attest / DeviceCheck, integridad en Android, permisos y límites en segundo plano. Cada observación conserva valor, estado y fuente antes de alimentar los motores de huella, línea base y reputación.",
    },
    badge: { en: "Layers 01–04 · 19 · 20", es: "Capas 01–04 · 19 · 20" },
    highlights: ["mobile", "observation", "identity", "baseline"],
    align: "left",
    section: "project1",
    subsystems: [
      {
        title: { en: "Mobile Platform Layer (Android & iOS)", es: "Capa Móvil (Android e iOS)" },
        components: ["Network Adapter", "Wi-Fi & Connectivity Observer", "Permission Manager", "App Attest / DeviceCheck"],
        summary: {
          en: "Handles OS callbacks, secure local storage, VPN integration, and device integrity signals without assuming Android/iOS API parity.",
          es: "Gestiona callbacks del SO, almacenamiento seguro, integración VPN y señales de integridad sin asumir paridad Android/iOS.",
        },
        tags: ["Android APIs", "iOS Network.framework", "Network Extension", "Secure Storage"],
      },
      {
        title: { en: "Network Observation Engine", es: "Motor de Observación de Red" },
        components: ["Connectivity Observer", "Gateway Observer", "DNS Observer", "Signal Observer", "Normalizer"],
        summary: {
          en: "Collects SSID, BSSID, randomized MACs, RSSI, frequency, band, PMF, gateway, DNS, and Wi-Fi ↔ cellular transitions with full provenance.",
          es: "Recopila SSID, BSSID, MAC aleatoria, RSSI, frecuencia, banda, PMF, gateway, DNS y transiciones Wi-Fi ↔ móvil con procedencia completa.",
        },
        tags: ["AVAILABLE", "PERMISSION_DENIED", "PLATFORM_UNSUPPORTED", "COLLECTION_FAILED"],
      },
      {
        title: { en: "Identity, Baselines & Reputation", es: "Identidad, Líneas Base y Reputación" },
        components: ["Fingerprint Engine", "Identity Matcher", "Change Detector", "Trust Memory", "Behavioral Baseline"],
        summary: {
          en: "Establishes 'what is normal' (typical BSSID, gateway, DNS, latency) and flags silent configuration shifts or identity inconsistencies.",
          es: "Establece 'qué es normal' (BSSID, gateway, DNS, latencia típicos) y detecta cambios silenciosos o inconsistencias de identidad.",
        },
        tags: ["Known Network", "Baseline Deviation", "Network Reputation", "Trust Memory"],
      },
    ],
  },
  {
    num: "02",
    name: {
      en: "Performance & Multi-Layer Security Analysis",
      es: "Rendimiento y Análisis de Seguridad Multicapa",
    },
    stack: [
      "Latency & Jitter",
      "Packet Loss & Throughput",
      "Wi-Fi / PMF Analyzer",
      "DNS Anomaly Engine",
      "TLS Chain Validator",
      "Captive Portal Classifier",
    ],
    desc: {
      en: "Measures real connection quality alongside deep Wi-Fi, DNS, TLS, and Captive Portal security, producing granular evidence and confidence instead of binary SAFE/UNSAFE guesses.",
      es: "Mide la calidad real de conexión junto con seguridad Wi-Fi, DNS, TLS y Portal Cautivo, produciendo evidencia y confianza granular en lugar de etiquetas binarias.",
    },
    details: {
      en: "Combines five specialized engines: Performance Measurement (latency, jitter, packet loss, throughput, stability with endpoint/timeout/quality metadata), Wi-Fi Security (encryption, auth, PMF), DNS Security (resolver identity, encrypted DNS detection, controlled queries, anomaly detection), TLS Analysis (certificate chains, hostnames, TLS versions, ciphers, cert history), and Captive Portal Analysis (distinguishing 5 states from Verified to Suspicious).",
      es: "Combina cinco motores especializados: Medición de Rendimiento (latencia, jitter, pérdida, caudal, estabilidad), Seguridad Wi-Fi (cifrado, auth, PMF), Seguridad DNS (identidad de resolvedor, DNS cifrado, anomalías), Análisis TLS (cadenas, hostnames, versiones, cifrados, historial) y Portal Cautivo (5 estados desde Verificado hasta Sospechoso).",
    },
    badge: { en: "Layers 05–09", es: "Capas 05–09" },
    highlights: ["performance", "wifi", "dns", "tls", "portal"],
    align: "right",
    section: "project2",
    subsystems: [
      {
        title: { en: "Network Performance Engine", es: "Motor de Rendimiento de Red" },
        components: ["Latency", "Jitter", "Packet Loss", "Throughput", "Stability"],
        summary: {
          en: "Tracks response time, variation, drops, and transfer speed with timestamp, endpoint, timeout, cancellation, and measurement quality metadata.",
          es: "Rastrea tiempo de respuesta, variación, caídas y velocidad con metadatos de endpoint, timeout, cancelación y calidad.",
        },
        tags: ["Latency", "Jitter", "Packet Loss", "Stability"],
      },
      {
        title: { en: "Wi-Fi, DNS & TLS Security Engines", es: "Motores de Seguridad Wi-Fi, DNS y TLS" },
        components: ["Encryption & PMF Analyzer", "Controlled DNS Query Engine", "TLS Chain & Cert History"],
        summary: {
          en: "Detects insecure Wi-Fi modes, unexpected DNS resolvers, missing encrypted DNS, invalid cert chains, hostname mismatches, and cert changes.",
          es: "Detecta modos Wi-Fi inseguros, resolvedores DNS inesperados, falta de DNS cifrado, cadenas TLS inválidas y cambios de certificado.",
        },
        tags: ["PMF", "Encrypted DNS", "Cert History", "Cipher Analysis"],
      },
      {
        title: { en: "Captive Portal Analysis Engine", es: "Motor de Análisis de Portal Cautivo" },
        components: ["Portal Detector", "Redirect Analyzer", "Certificate Analyzer", "Portal Classifier"],
        summary: {
          en: "Classifies networks into 5 states: No portal, Portal detected, Portal verified, Portal unverified, or Suspicious portal characteristics.",
          es: "Clasifica redes en 5 estados: Sin portal, Portal detectado, Verificado, No verificado o Características sospechosas.",
        },
        tags: ["No Portal", "Verified", "Unverified", "Suspicious"],
      },
    ],
  },
  {
    num: "03",
    name: {
      en: "Evidence, Confidence & Policy Reasoning",
      es: "Evidencia, Confianza y Razonamiento de Políticas",
    },
    stack: [
      "Security Session Engine",
      "Evidence Engine",
      "Finding Engine",
      "Confidence Engine",
      "Contextual Risk",
      "Policy & Recommendation",
    ],
    desc: {
      en: "Bridges raw technical telemetry into explainable, confidence-weighted findings, contextual risk scores, and concrete user actions.",
      es: "Conecta la telemetría técnica con hallazgos explicables ponderados por confianza, riesgo contextual y acciones concretas para el usuario.",
    },
    details: {
      en: "Rather than saying 'Network is dangerous', WI-Safe models evolving Security Sessions and runs a strict reasoning chain: Observation/DNS/TLS/Portal Evidence → Evidence-Backed Findings → First-Class Confidence (evidence quality + signal consistency + platform capability + corroborating signals + historical consistency) → Contextual Risk → Actionable Recommendations (avoid sensitive activity, verify network, enable protected DNS, activate secure tunnel, wait to stabilize, or disconnect).",
      es: "En lugar de decir 'La red es peligrosa', WI-Safe modela Sesiones de Seguridad evolutivas y ejecuta una cadena estricta: Evidencia → Hallazgos Respaldados → Confianza de Primera Clase → Riesgo Contextual → Recomendaciones Accionables (evitar actividad sensible, activar DNS protegido, túnel seguro, esperar o desconectar).",
    },
    badge: { en: "Layers 10–15", es: "Capas 10–15" },
    highlights: ["evidence", "confidence", "policy"],
    align: "left",
    section: "project3",
    subsystems: [
      {
        title: { en: "Security Session & Evidence Engine", es: "Motor de Sesión de Seguridad y Evidencia" },
        components: ["Temporal Session Model", "Identity Evidence", "DNS/TLS/Portal Evidence", "Finding Engine"],
        summary: {
          en: "Models how network conditions evolve over time and converts multi-layer evidence into auditable findings instead of arbitrary labels.",
          es: "Modela cómo evolucionan las condiciones de red en el tiempo y convierte evidencia multicapa en hallazgos auditables.",
        },
        tags: ["BSSID Changed", "DNS Anomaly", "TLS Anomaly", "Threat Match"],
      },
      {
        title: { en: "Confidence & Contextual Risk Engine", es: "Motor de Confianza y Riesgo Contextual" },
        components: ["Evidence Quality", "Signal Consistency", "Platform Capability", "User Context"],
        summary: {
          en: "Treats confidence as a first-class citizen, combining corroborating signals and history to compute contextual risk.",
          es: "Trata la confianza como ciudadano de primera clase, combinando señales corroborantes e historial para calcular riesgo contextual.",
        },
        tags: ["First-Class Confidence", "Multi-Signal Risk", "Historical Consistency"],
      },
      {
        title: { en: "Recommendation & Policy Engine", es: "Motor de Recomendación y Políticas" },
        components: ["Policy Rules", "Action Selector", "Auto-Protection Triggers"],
        summary: {
          en: "Outputs clear next steps: Avoid sensitive activity, verify network, enable protected DNS, activate secure tunnel, or disconnect.",
          es: "Genera pasos claros: Evitar actividad sensible, verificar red, activar DNS protegido, activar túnel seguro o desconectar.",
        },
        tags: ["Enable Protected DNS", "Activate Tunnel", "Avoid Sensitive Activity"],
      },
    ],
  },
  {
    num: "04",
    name: {
      en: "Active Protection, Resource & Backend Scale",
      es: "Protección Activa, Recursos y Plataforma Backend",
    },
    stack: [
      "Protected DNS",
      "VPN / Kill Switch",
      "Threat Intelligence",
      "Resource Management",
      "Backend Platform",
      "Self-Security",
    ],
    desc: {
      en: "Enforces protection via Encrypted DNS, Threat Intel, and Secure Tunnels while managing mobile battery/Doze limits and securing WI-Safe's own infrastructure.",
      es: "Aplica protección mediante DNS cifrado, Threat Intel y túneles seguros gestionando batería/Doze en móvil y protegiendo la propia infraestructura de WI-Safe.",
    },
    details: {
      en: "Transitions from detection to protection via Protected DNS (malicious-domain, phishing, tracker, and category filtering), VPN / Secure Tunnel with Kill Switch and Auto-Protection, and external Threat Intelligence feeds. Mobile Resource Management prefers passive OS observation, batches telemetry, throttles under low battery/Doze, and offers Balanced, Battery Saver, and Maximum Protection modes. Backed by an API Gateway, queues, workers, observability, and end-to-end threat modeling of WI-Safe itself.",
      es: "Pasa de detección a protección mediante DNS Protegido, VPN / Túnel Seguro con Kill Switch y fuentes de Threat Intelligence. La gestión de recursos móviles prioriza observación pasiva, batching, throttling por batería/Doze y modos Equilibrado, Ahorro y Máxima Protección. Respaldado por API Gateway, colas, workers y modelado de amenazas propio.",
    },
    badge: { en: "Layers 16–18 · 22–25", es: "Capas 16–18 · 22–25" },
    highlights: ["shield", "vpn", "intel"],
    align: "right",
    section: "project4",
    subsystems: [
      {
        title: { en: "Protected DNS, VPN & Threat Intel", es: "DNS Protegido, VPN y Threat Intel" },
        components: ["Secure DNS", "Domain Policy", "Tunnel Controller", "Kill Switch", "Threat Reputation"],
        summary: {
          en: "Blocks phishing, malware, and trackers at the DNS layer and routes traffic through a kill-switch-protected tunnel when risk is elevated.",
          es: "Bloquea phishing, malware y rastreadores en DNS y enruta el tráfico por un túnel con kill switch cuando el riesgo sube.",
        },
        tags: ["Encrypted DNS", "Phishing Block", "Kill Switch", "Threat Feeds"],
      },
      {
        title: { en: "Mobile Resource Management", es: "Gestión de Recursos Móviles" },
        components: ["Passive Observation", "Justified Active Probing", "Batching", "Battery/Doze Throttling"],
        summary: {
          en: "Never behaves like a noisy desktop scanner; adapts to Doze/background limits with Balanced, Battery Saver, and Maximum Protection modes.",
          es: "Nunca actúa como un escáner de escritorio ruidoso; se adapta a Doze con modos Equilibrado, Ahorro y Máxima Protección.",
        },
        tags: ["Balanced", "Battery Saver", "Maximum Protection", "Doze-Aware"],
      },
      {
        title: { en: "Backend & Security of WI-Safe Itself", es: "Backend y Seguridad Propia de WI-Safe" },
        components: ["API Gateway", "Queues & Workers", "Threat Modeling", "Crypto & Privacy Review"],
        summary: {
          en: "Solves both security problems: protecting users from network threats and protecting the sensitive telemetry WI-Safe itself collects.",
          es: "Resuelve ambos problemas: proteger al usuario de amenazas de red y proteger la telemetría sensible que WI-Safe recopila.",
        },
        tags: ["Auth & Consent", "Threat Modeling", "Secure Storage", "Observability"],
      },
    ],
  },
];
