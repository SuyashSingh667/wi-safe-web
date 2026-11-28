export type Lang = "en" | "es";

export const LANGUAGES: Lang[] = ["en"];
export const DEFAULT_LANG: Lang = "en";

type Leaf = Record<Lang, string>;
type Node = Leaf | { [key: string]: Node };

function isLeaf(node: Node): node is Leaf {
  return typeof (node as Leaf).en === "string";
}

export const DICT = {
  picker: {
    season: { en: "Theme", es: "Tema" },
    language: { en: "Language", es: "Idioma" },
  },
  seasons: {
    spring: { en: "Emerald", es: "Esmeralda" },
    summer: { en: "Amber", es: "Ámbar" },
    autumn: { en: "Crimson", es: "Carmesí" },
    winter: { en: "Arctic", es: "Ártico" },
  },
  nav: {
    aria: { en: "Sections", es: "Secciones" },
    home: { en: "Overview", es: "Inicio" },
    stack: { en: "15 Engines", es: "15 Motores" },
    experience: { en: "Lifecycle", es: "Ciclo de Vida" },
    project: { en: "Layer", es: "Capa" },
    comparison: { en: "Compare", es: "Comparativa" },
    contact: { en: "Platform", es: "Plataforma" },
  },
  header: {
    availability: {
      en: "Cross-Platform Security & Intelligence",
      es: "Seguridad e Inteligencia Multiplataforma",
    },
    architectureBtn: {
      en: "Lifecycle",
      es: "Ciclo de Vida",
    },
    compareBtn: {
      en: "Compare",
      es: "Comparativa",
    },
    contactBtn: {
      en: "Contact Me",
      es: "Contáctame",
    },
  },
  hero: {
    greeting: {
      en: "Consumer Network Security & Intelligence",
      es: "Seguridad e Inteligencia de Red para el Consumidor",
    },
    roleLine: {
      en: "Observe. Measure. Analyze. Remember. Assess. Protect.",
      es: "Observar. Medir. Analizar. Recordar. Evaluar. Proteger.",
    },
    tagline: {
      en: "What is happening to my connection right now, how trustworthy is the evidence, what changed compared with what I normally see, and what should I do about it?",
      es: "¿Qué ocurre con mi conexión ahora mismo, qué tan fiable es la evidencia, qué cambió respecto a lo habitual y qué debo hacer al respecto?",
    },
    cv: { en: "Explore Lifecycle", es: "Explorar Ciclo de Vida" },
    hire: { en: "Compare Solutions", es: "Comparar Soluciones" },
    scroll: { en: "Scroll to inspect architecture", es: "Desliza para explorar la arquitectura" },
    keysHint: {
      en: "· hover over the engine keys",
      es: "· pasa el ratón sobre las teclas",
    },
  },
  stack: {
    title: { en: "15 Core Engines", es: "15 Motores Clave" },
    hint: {
      en: "(hint: hover over any keycap to inspect its subsystem)",
      es: "(pista: pasa el ratón por cualquier tecla para ver su subsistema)",
    },
    hintMobile: {
      en: "The 15 subsystems powering WI-Safe's continuous intelligence loop.",
      es: "Los 15 subsistemas que impulsan el ciclo continuo de WI-Safe.",
    },
  },
  experience: {
    title: { en: "The Lifecycle", es: "El Ciclo de Vida" },
    subtitle: {
      en: "8 synchronized stages with continuous reassessment, built for Android & iOS realities.",
      es: "8 etapas sincronizadas con reevaluación continua, diseñadas para Android e iOS.",
    },
  },
  projects: {
    kicker: { en: "architecture pillar", es: "pilar de arquitectura" },
    viewMore: { en: "Inspect Subsystems", es: "Inspeccionar Subsistemas" },
    openSite: { en: "View Comparison", es: "Ver Comparativa" },
    viewCode: { en: "Lifecycle Flow", es: "Flujo del Ciclo" },
    close: { en: "Close", es: "Cerrar" },
    stackLabel: { en: "Subsystems & Signals", es: "Subsistemas y Señales" },
    overview: { en: "Technical Architecture", es: "Arquitectura Técnica" },
  },
  comparison: {
    kicker: { en: "competitive matrix", es: "matriz competitiva" },
    title: { en: "WI-Safe vs Existing Products", es: "WI-Safe frente a Productos Existentes" },
    subtitle: {
      en: "Existing tools specialize in a single layer. WI-Safe unifies observation, fingerprinting, security analysis, evidence reasoning, and active protection.",
      es: "Las herramientas actuales se especializan en una sola capa. WI-Safe unifica observación, fingerprinting, análisis, razonamiento de evidencia y protección activa.",
    },
  },
  contact: {
    kicker: { en: "platform & trust", es: "plataforma y confianza" },
    title: { en: "Built for Real-World Networks", es: "Diseñado para Redes Reales" },
    body: {
      en: "From home Wi-Fi and university campuses to hotels, airports, cafés, and cellular handoffs, WI-Safe protects both the user from network threats and the telemetry it collects.",
      es: "Desde Wi-Fi doméstico y campus universitarios hasta hoteles, aeropuertos y redes móviles, WI-Safe protege al usuario y también la telemetría que recopila.",
    },
    exploreLifecycle: { en: "Back to Lifecycle", es: "Volver al Ciclo de Vida" },
    viewMatrix: { en: "Comparison Matrix", es: "Matriz Comparativa" },
    contactCta: { en: "Contact Me", es: "Contáctame" },
    footer: {
      en: "© 2026 Vendici Studios · WI-Safe Network Security & Intelligence.",
      es: "© 2026 Vendici Studios · WI-Safe Seguridad e Inteligencia de Red.",
    },
  },
  contactPage: {
    back: { en: "Back to WI-Safe", es: "Volver a WI-Safe" },
    kicker: { en: "get in touch", es: "contacto directo" },
    title: { en: "Contact Me", es: "Contáctame" },
    subtitle: {
      en: "Questions about WI-Safe's architecture, mobile SDK integration, or early access pilots? Send a message below.",
      es: "¿Preguntas sobre la arquitectura de WI-Safe, integración móvil o pilotos de acceso anticipado? Envía un mensaje.",
    },
    nameLabel: { en: "Name", es: "Nombre" },
    namePlaceholder: { en: "Your name", es: "Tu nombre" },
    emailLabel: { en: "Email", es: "Correo electrónico" },
    emailPlaceholder: { en: "you@example.com", es: "tu@ejemplo.com" },
    topicLabel: { en: "Topic", es: "Tema" },
    topics: {
      pilot: { en: "Early Access & Pilot", es: "Acceso Anticipado y Piloto" },
      architecture: { en: "Architecture & Security", es: "Arquitectura y Seguridad" },
      partnership: { en: "Enterprise / University", es: "Empresa / Universidad" },
      general: { en: "General Inquiry", es: "Consulta General" },
    },
    messageLabel: { en: "Message", es: "Mensaje" },
    messagePlaceholder: {
      en: "Tell me about your network security use case or question...",
      es: "Cuéntame sobre tu caso de uso o consulta...",
    },
    submit: { en: "Send Message", es: "Enviar Mensaje" },
    sentTitle: { en: "Message Ready", es: "Mensaje Listo" },
    sentBody: {
      en: "Thanks for reaching out! Your message has been prepared. You can also copy the email address or send another note.",
      es: "¡Gracias por escribir! Tu mensaje está listo; también puedes copiar el correo o enviar otra nota.",
    },
    sendAnother: { en: "Send another message", es: "Enviar otro mensaje" },
    directKicker: { en: "direct channels", es: "canales directos" },
    directTitle: { en: "Direct Contact", es: "Contacto Directo" },
    copyEmail: { en: "Copy Email", es: "Copiar Correo" },
    emailCopied: { en: "Email copied", es: "Correo copiado" },
    openMail: { en: "Open Mail App", es: "Abrir Correo" },
  },
  keyboard: {
    taglines: {
      mobile: {
        en: "Android & iOS platform adapters with zero assumptions of API parity.",
        es: "Adaptadores Android e iOS sin asumir paridad de APIs.",
      },
      observation: {
        en: "SSID, BSSID, RSSI, gateway, DNS & provenance on every sample.",
        es: "SSID, BSSID, RSSI, gateway, DNS y procedencia en cada muestra.",
      },
      identity: {
        en: "Fingerprints & Trust Memory detect spoofed or altered networks.",
        es: "Huellas digitales y memoria de confianza detectan redes alteradas.",
      },
      baseline: {
        en: "Learns what is normal for each network to spot silent deviations.",
        es: "Aprende lo normal en cada red para detectar desviaciones.",
      },
      performance: {
        en: "Latency, jitter, packet loss, throughput & stability with context.",
        es: "Latencia, jitter, pérdida de paquetes, caudal y estabilidad.",
      },
      wifi: {
        en: "Encryption, auth & PMF analysis with evidence + confidence.",
        es: "Análisis de cifrado, autenticación y PMF con evidencia y confianza.",
      },
      dns: {
        en: "Detects resolver hijacks, encrypted DNS gaps & response anomalies.",
        es: "Detecta secuestro de DNS, falta de cifrado y respuestas anómalas.",
      },
      tls: {
        en: "Validates cert chains, hostnames, ciphers & certificate history.",
        es: "Valida cadenas, hostnames, cifrados e historial de certificados.",
      },
      portal: {
        en: "Classifies captive portals: verified, unverified, or suspicious.",
        es: "Clasifica portales cautivos: verificados, no verificados o sospechosos.",
      },
      evidence: {
        en: "Bridges raw telemetry into structured, auditable findings.",
        es: "Convierte telemetría en hallazgos estructurados y auditables.",
      },
      confidence: {
        en: "Weights signal quality, corroboration & history into contextual risk.",
        es: "Pondera calidad, corroboración e historial en riesgo contextual.",
      },
      policy: {
        en: "Turns risk into concrete actions: verify, enable DNS, or tunnel.",
        es: "Convierte el riesgo en acciones: verificar, activar DNS o túnel.",
      },
      shield: {
        en: "Encrypted DNS with malicious-domain, phishing & tracker blocking.",
        es: "DNS cifrado con bloqueo de malware, phishing y rastreadores.",
      },
      vpn: {
        en: "Secure tunnel, kill switch & auto-protection respecting OS limits.",
        es: "Túnel seguro, kill switch y autoprotección respetando el SO.",
      },
      intel: {
        en: "Correlates sessions, network reputation & external threat feeds.",
        es: "Correlaciona sesiones, reputación de red e inteligencia externa.",
      },
    },
  },
} as const satisfies Record<string, Node>;

export function translate(path: string, lang: Lang): string {
  const parts = path.split(".");
  let ref: Node = DICT as unknown as Node;
  for (const p of parts) {
    if (isLeaf(ref)) return path;
    ref = (ref as { [key: string]: Node })[p];
    if (ref === undefined) return path;
  }
  if (isLeaf(ref)) return ref[lang] ?? ref.en ?? path;
  return path;
}
