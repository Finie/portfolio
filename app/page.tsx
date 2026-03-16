"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import type { CSSProperties, ReactNode } from "react";

type TimelineEntry = {
  company: string;
  role: string;
  summary: string;
  focus: string[];
  callout: string;
  links?: ExternalLink[];
  logo?: BrandLogo;
};

type ExternalLink = {
  label: string;
  href: string;
};

type BrandLogo = {
  alt: string;
  src: string;
  frameClassName?: string;
  imageClassName?: string;
};

type ProtocolCard = {
  name: string;
  subtitle: string;
  points: string[];
};

type SkillGroup = {
  title: string;
  items: string[];
};

type EngagementTrack = {
  title: string;
  body: string;
  chips: string[];
};

type ProjectEntry = {
  name: string;
  description: string;
  problem: string;
  role: string;
  communicationChallenge: string;
  architectureDecision: string;
  protocols: string[];
  stack: string[];
  logo?: { src: string; alt: string };
  links?: ExternalLink[];
};

type ArchitectureNode = {
  label: string;
  x: number;
  y: number;
  radius: number;
  delay: number;
  dx?: number;
  dy?: number;
  fontSize?: string;
  textAnchor?: "start" | "middle" | "end" | "inherit";
};


const EASING: [number, number, number, number] = [0.16, 1, 0.3, 1];
const VIEWPORT = { once: true, amount: 0.18 };

const navigation = [
  { label: "About", href: "#about" },
  { label: "Philosophy", href: "#philosophy" },
  { label: "Journey", href: "#journey" },
  { label: "Systems", href: "#systems" },
  { label: "Protocols", href: "#protocols" },
  { label: "Architecture", href: "#architecture" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

const heroHighlights = [
  "Senior Software Engineer",
  "Systems Architect",
  "Mobile + Backend Engineer",
];

const heroStats = [
  {
    label: "Primary Focus",
    value: "Connected systems",
    note: "reliable communication across clients, services, data, and external integrations",
  },
  {
    label: "Delivery Range",
    value: "Mobile to cloud",
    note: "Mobile Client, Web Client, API Gateway, Application Services, and data stores",
  },
  {
    label: "Working Style",
    value: "Systems-first",
    note: "contracts, state ownership, async workflows, and observability matter",
  },
];

const aboutPoints = [
  "Mobile Client & Web Client flows",
  "API Gateway design",
  "Application Services",
  "PostgreSQL & Redis state",
  "Worker Queue & Background Workers",
  "Realtime Service & MQTT Broker",
  "External Integrations",
];

const philosophyPoints = [
  {
    title: "Systems are ecosystems",
    body: "Modern software is not code running alone. It is clients, APIs, services, brokers, databases, devices, and networks communicating continuously.",
  },
  {
    title: "Structure matters",
    body: "I care about how systems are decomposed, how contracts are shaped, and how teams can evolve services independently.",
  },
  {
    title: "Communication is architecture",
    body: "Protocol choice, payload design, latency, retries, and idempotency all shape reliability and system behavior.",
  },
  {
    title: "Failure must be visible",
    body: "Observability is part of design. If communication paths fail silently, the architecture is incomplete.",
  },
  {
    title: "Scale is more than traffic",
    body: "A scalable platform handles growth in load, features, partners, and engineering teams without collapsing into coupling.",
  },
  {
    title: "Think across the stack",
    body: "I work as both builder and architect, reasoning from UI and mobile clients all the way down to transport and inter-service communication.",
  },
];

const timeline: TimelineEntry[] = [
  {
    company: "Tospay Ltd",
    role: "Integration Engineer",
    summary:
      "Worked on integration systems involving SGR bytecode, a railway and terminal payload format, translating lower-level protocol messages into REST interfaces consumable by third-party systems integrating with SGR services.",
    focus: [
      "Integration engineering",
      "Protocol translation",
      "Service interoperability",
      "Backend communication design",
      "External systems integration",
    ],
    callout: "Built translation boundaries that turned specialized transport payloads into stable API contracts.",
    links: [{ label: "Website", href: "https://www.tospay.net/" }],
    logo: { alt: "Tospay logo", src: "/logos/tospay.svg", imageClassName: "h-8 w-auto" },
  },
  {
    company: "Gladys Technologies",
    role: "Mobile Engineer",
    summary:
      "Worked on a mobile application and third-party APIs for a regulated fintech platform supporting wallet-driven payment experiences in Kenya.",
    focus: [
      "Fintech systems",
      "Mobile platforms",
      "API integrations",
      "Regulated software",
      "Payment experiences",
    ],
    callout: "Built product and integration layers in a regulated environment where reliability, compliance, and clear API contracts all mattered.",
    links: [{ label: "Website", href: "https://www.joingladys.com/" }],
    logo: { alt: "Gladys logo", src: "/logos/gladys.png", imageClassName: "h-10 w-auto" },
  },
  {
    company: "Alsoug",
    role: "Android Engineer",
    summary:
      "Built MyCashi, a digital payments and e-wallet style product in South Sudan serving local financial use cases such as transfers, bill pay, top-ups, and wallet-oriented mobile finance.",
    focus: [
      "Android engineering",
      "Payment systems",
      "Mobile financial services",
      "Emerging market reliability",
      "Resilient client behavior",
    ],
    callout: "Designed mobile payment software for environments where connectivity and infrastructure are not guaranteed.",
    links: [
      { label: "MyCashi Web", href: "https://www.getcashi.com/" },
      { label: "MyCashi Android", href: "https://play.google.com/store/apps/details?id=com.alsoug.mycashi" },
    ],
    logo: { alt: "Cashi logo", src: "/logos/cashi.png", frameClassName: "px-3 py-2", imageClassName: "h-12 w-auto" },
  },
  {
    company: "Power Financial Wellness",
    role: "iOS Engineer",
    summary:
      "Developed and maintained Power iOS Kenya, Power iOS Uganda, and FCB Bank Zambia iOS with emphasis on secure financial mobile experiences, maintainable architecture, and stable client networking.",
    focus: [
      "Native iOS engineering",
      "Secure financial UX",
      "Maintainable mobile architecture",
      "Banking product delivery",
      "Client networking",
    ],
    callout: "Built native banking and finance experiences across multiple markets and product contexts.",
    links: [
      { label: "Website", href: "https://yourpower.io/" },
      { label: "Power iOS", href: "https://apps.apple.com/ke/app/power-financial-wellness/id6471488866" },
      { label: "Power Android", href: "https://play.google.com/store/apps/details?id=com.power.dev" },
    ],
    logo: { alt: "Power logo", src: "/logos/power.svg", frameClassName: "px-4 py-2", imageClassName: "h-9 w-auto" },
  },
  {
    company: "NCBA",
    role: "Mobile Engineer / Lead",
    summary:
      "Led or heavily contributed to CarDuka mobile while also working on AuctionDuka, combining product engineering, architecture ownership, and close coordination with API-backed business systems and partner workflows.",
    focus: [
      "Mobile leadership",
      "Product engineering",
      "Architecture ownership",
      "Backend collaboration",
      "Business systems integration",
    ],
    callout: "Owned product-facing mobile architecture while keeping client contracts stable as backend capabilities and partner workflows evolved.",
    links: [
      { label: "CarDuka Web", href: "https://carduka.com/" },
      { label: "CarDuka Android", href: "https://play.google.com/store/apps/details?id=com.carduka.ncba" },
      { label: "CarDuka iOS", href: "https://apps.apple.com/ke/app/carduka/id6746567085" },
    ],
    logo: { alt: "NCBA logo", src: "/logos/ncba.png", frameClassName: "px-4 py-2", imageClassName: "h-9 w-auto" },
  },
];

const communicationCards = [
  {
    title: "API Gateway & Client Layer",
    body: "Mobile Client and Web Client traffic enters through an API Gateway that handles routing, authentication, and the optional GraphQL Gateway (BFF) used for aggregated client reads.",
  },
  {
    title: "Application Services & State",
    body: "Application Services own business rules, persist durable records in PostgreSQL, and use Redis for session state, caching, and short-lived coordination.",
  },
  {
    title: "Worker Queue & Background Workers",
    body: "Application Services enqueue jobs for settlement, notifications, and external service calls. Background Workers consume them asynchronously with retries, idempotency, and failure isolation so client requests stay fast.",
  },
  {
    title: "Realtime Service vs MQTT Broker",
    body: "Realtime Service uses WebSockets for direct client-server state synchronization. MQTT Broker handles topic-based pub/sub when multiple distributed clients need the same lightweight broadcast.",
  },
];

const architectureDecisions = [
  "API Gateway contracts and auth boundaries",
  "Application Services and data ownership",
  "PostgreSQL durability with Redis hot state",
  "Worker Queue semantics, retries, and idempotency",
  "External integration failure isolation",
  "Realtime propagation and observability",
];

const protocolCards: ProtocolCard[] = [
  {
    name: "REST",
    subtitle: "Default request-response boundary",
    points: [
      "Used for Mobile Client and Web Client requests through the API Gateway",
      "Used for explicit service-to-service and partner integration calls",
      "Fits authentication, validation, versioning, and retry-aware workflows",
      "Keeps write paths and external boundaries easy to reason about",
      "The default choice unless a system has a stronger reason to do otherwise",
    ],
  },
  {
    name: "GraphQL",
    subtitle: "Optional GraphQL Gateway (BFF) inside the API Gateway",
    points: [
      "Used when a client needs an aggregated read model across multiple Application Services",
      "Lives inside the API Gateway as a client-facing BFF, not as a separate service boundary",
      "Schema-driven reads keep complex UI queries explicit and typed",
      "Useful for composition-heavy dashboards and marketplace views",
      "Not a default replacement for clear REST contracts on write paths",
    ],
  },
  {
    name: "WebSockets",
    subtitle: "Session-oriented live state synchronization",
    points: [
      "Used by the Realtime Service for direct client-server updates",
      "Fits order state changes, delivery progress, live dashboards, and status transitions",
      "Keeps UI state aligned without forcing clients to poll",
      "Best when the update is tied to a user session or active screen",
      "Separate from background processing and broker-based broadcast",
    ],
  },
  {
    name: "MQTT",
    subtitle: "Topic-based pub/sub broadcast",
    points: [
      "Used by the MQTT Broker when multiple clients subscribe to the same shared topic",
      "Useful for lightweight fan-out across distributed clients and constrained networks",
      "Good for broadcast-style updates where direct session ownership is not the point",
      "Different from WebSockets: MQTT is topic-driven pub/sub, not a direct client-server session channel",
      "Applied only in products that genuinely benefit from shared subscriptions",
    ],
  },
  {
    name: "TCP / UDP",
    subtitle: "Transport choices that shape protocol behavior",
    points: [
      "TCP underpins HTTP, WebSockets, and most MQTT sessions in application systems like these",
      "UDP only matters when low-latency tradeoffs justify weaker delivery guarantees",
      "Reliability, ordering, and connection behavior shape how higher-level protocols behave",
      "Useful for debugging network issues and making realistic latency assumptions",
      "Important architectural context, even when it is not the product-facing abstraction",
    ],
  },
  {
    name: "System Integration",
    subtitle: "Interoperability across heterogeneous systems",
    points: [
      "Translate partner-specific payloads into internal contracts the platform can trust",
      "Separate inbound webhook handling from outbound partner calls",
      "Treat retries, idempotency, and observability as part of the interface",
      "Keep External Integrations from leaking quirks into Application Services",
      "Make failure modes explicit so production behavior stays understandable",
    ],
  },
];

const skillGroups: SkillGroup[] = [
  {
    title: "Backend",
    items: [
      "Python", "Java", "Node.js", "Flask", "Spring Boot",
      "API design", "Microservices", "Distributed backend systems",
      "PostgreSQL", "Redis", "Message queues", "Background workers",
      "Job scheduling", "Database migrations", "Event-driven architecture", "Caching strategies",
    ],
  },
  {
    title: "Mobile",
    items: [
      "Android", "Kotlin", "Jetpack Compose", "iOS", "Swift", "SwiftUI", "React Native",
      "Room / SQLite", "Core Data", "Offline-first architecture",
      "WorkManager", "BGTaskScheduler", "StateFlow / Combine",
      "Redux / Zustand", "Local sync & cache strategies", "App lifecycle management",
    ],
  },
  {
    title: "Frontend",
    items: [
      "React", "Next.js", "TypeScript", "Modern UI architecture",
      "State management (Redux, Zustand)", "React Query / SWR",
      "Server state vs client state", "SSR / SSG / ISR",
      "Optimistic UI", "IndexedDB / local storage",
    ],
  },
  {
    title: "Systems / Infrastructure",
    items: [
      "Docker", "Linux", "Service integration", "Real-time systems", "Observability-minded engineering",
      "PostgreSQL", "Redis", "Message brokers", "CI/CD pipelines",
      "Database indexing & query optimization", "Process supervision",
    ],
  },
  {
    title: "Communication / Networking",
    items: ["REST", "GraphQL", "WebSockets", "MQTT", "HTTP", "TCP", "UDP", "Webhooks", "Event streaming", "Long polling"],
  },
  {
    title: "Working Style",
    items: [
      "Architecture thinking", "Debugging", "System design",
      "AI-assisted iteration", "Rapid prototyping with production awareness",
      "Performance profiling", "Incident investigation", "Data modeling",
    ],
  },
];

const featuredWork: ProjectEntry[] = [
  {
    name: "Bebea",
    description: "Neighborhood commerce platform coordinating customers, vendors, riders, and local delivery flows.",
    problem: "Customers needed to discover nearby vendors, place orders, and track fulfillment without breaking the vendor and rider workflow behind the scenes.",
    role: "Founder, product architect, and systems builder across clients, Application Services, and delivery operations.",
    communicationChallenge:
      "The system had to keep customers, vendors, and riders synchronized while Application Services coordinated orders, geospatial discovery, and fulfillment state across unreliable mobile networks.",
    architectureDecision:
      "I treated order state as durable records in PostgreSQL, used Redis for fast operational lookups, and pushed live status through WebSockets for session-specific updates while reserving MQTT for shared broadcast-style delivery coordination.",
    protocols: ["REST", "WebSockets", "MQTT"],
    stack: ["React Native", "API Gateway", "Application Services", "PostgreSQL", "Redis", "Background Workers", "Geospatial search"],
    logo: { src: "/logos/bebea_icon.png", alt: "Bebea logo" },
    links: [{ label: "Visit site", href: "https://bebea.net" }],
  },
  {
    name: "MyCashi",
    description: "Digital payments and e-wallet style product serving local financial use cases in South Sudan.",
    problem: "Users needed transfers, bill pay, top-ups, and wallet flows that still felt trustworthy when network quality was inconsistent.",
    role: "Android engineer responsible for payment-facing client architecture, request handling, and mobile reliability.",
    communicationChallenge:
      "The Mobile Client had to manage intermittent connectivity, request retries, and transaction state without confusing users or duplicating sensitive actions.",
    architectureDecision:
      "I favored clear REST contracts, defensive client networking, and idempotent request handling so payment flows could recover cleanly when the network or partner response path was unstable.",
    protocols: ["REST"],
    stack: ["Android", "Kotlin", "REST APIs", "Client networking", "Request retries", "Offline safeguards"],
    logo: { src: "/logos/mycashi_icon.png", alt: "MyCashi logo" },
    links: [
      { label: "Website", href: "https://www.getcashi.com/" },
      { label: "Android", href: "https://play.google.com/store/apps/details?id=com.alsoug.mycashi" },
    ],
  },
  {
    name: "CarDuka",
    description: "NCBA-backed vehicle marketplace product with customer journeys that depended on reliable backend coordination.",
    problem: "Users needed a clean mobile experience while the product coordinated marketplace actions with banking and partner systems behind the API boundary.",
    role: "Mobile engineer and architecture owner for client flows, API integration strategy, and maintainable app structure.",
    communicationChallenge:
      "The Mobile Client depended on multiple backend capabilities, and the API surface had to stay stable while product requirements and partner workflows kept changing.",
    architectureDecision:
      "I pushed for a consistent API Gateway boundary and clear application-level contracts so the app could evolve without coupling presentation logic to backend service changes.",
    protocols: ["REST"],
    stack: ["Mobile architecture", "API Gateway contracts", "Maintainable client state", "Backend collaboration", "Partner workflows"],
    logo: { src: "/logos/carduka_icon.png", alt: "CarDuka logo" },
    links: [
      { label: "Website", href: "https://carduka.com/" },
      { label: "Android", href: "https://play.google.com/store/apps/details?id=com.carduka.ncba" },
      { label: "iOS", href: "https://apps.apple.com/ke/app/carduka/id6746567085" },
    ],
  },
  {
    name: "AuctionDuka",
    description: "Auction marketplace product inside NCBA's digital product suite.",
    problem: "The platform needed auction-specific user flows, listing data, and transactional state without duplicating core backend capabilities.",
    role: "Engineer contributing to product delivery, API integration, and system-aware feature design.",
    communicationChallenge:
      "Auction views pulled data from multiple backend capabilities, so read models had to stay coherent while write flows remained predictable.",
    architectureDecision:
      "A GraphQL Gateway (BFF) was useful for composing auction read models, while core mutations and partner-facing workflows stayed on explicit REST contracts.",
    protocols: ["REST", "GraphQL"],
    stack: ["Marketplace reads", "GraphQL Gateway (BFF)", "REST mutations", "Product engineering"],
    logo: { src: "/logos/ncba.png", alt: "NCBA / AuctionDuka logo" },
  },
];

const founderPoints = [
  "Design from first principles",
  "Own architecture decisions",
  "Move from concept to product",
  "Think beyond tickets into systems, operations, and business impact",
];

const engagementTracks: EngagementTrack[] = [
  {
    title: "Founders who do not know where to start",
    body: "I can help turn an idea into a practical first product by shaping MVP scope, choosing a sensible stack, defining the architecture, and building the early platform with production awareness.",
    chips: ["Founding engineer", "Startup MVP", "Technical roadmap", "Architecture direction"],
  },
  {
    title: "Teams hiring across mobile and backend",
    body: "I am useful in environments that need one senior engineer to reason from Mobile Client and Web Client behavior down to API Gateway contracts, Application Services, data stores, and async execution.",
    chips: ["React Native", "Kotlin", "Swift", "TypeScript", "Node.js", "Python", "Java"],
  },
  {
    title: "Fintech and integration-heavy products",
    body: "I work well on systems where payments, External Integrations, a Worker Queue, Background Workers, and live client updates all need to operate reliably under production pressure.",
    chips: ["Fintech", "API Gateway", "Background Workers", "REST APIs", "WebSockets", "MQTT"],
  },
];

const serviceSearchTags = [
  "Founding engineer",
  "Mobile + backend systems",
  "API Gateway design",
  "Application Services",
  "PostgreSQL / Redis",
  "Realtime systems",
  "Fintech integrations",
  "React Native / Kotlin / Swift",
  "Node.js / Python / Java",
];

const skillGroupAccentColors = [
  "rgba(78, 165, 255, 0.75)",   // Backend - blue
  "rgba(142, 102, 255, 0.75)",  // Mobile - purple
  "rgba(87, 241, 214, 0.75)",   // Frontend - teal
  "rgba(251, 146, 60, 0.65)",   // Systems - orange
  "rgba(52, 211, 153, 0.72)",   // Networking - emerald
  "rgba(168, 85, 247, 0.68)",   // Working Style - violet
];

const aiPoints = [
  "Debugging complex issue chains across clients and services",
  "Reducing iteration time during implementation and refinement",
  "Using AI to explore architecture options before committing to a path",
  "Accelerating repetitive coding and scaffolding work",
  "Compressing feedback loops while keeping engineering judgment in control",
];


const bebeaArchitectureLayers = [
  {
    label: "Mobile Client",
    detail: "Customer, vendor, and rider mobile flows across iOS and Android",
    protocols: ["REST", "WebSockets", "MQTT"],
    color: "#4ea5ff",
  },
  {
    label: "Web Client",
    detail: "Operational dashboards and back-office views for marketplace coordination",
    protocols: ["REST", "GraphQL"],
    color: "#8e66ff",
  },
  {
    label: "API Gateway",
    detail: "Routing, auth, rate limiting, and GraphQL Gateway (BFF) for aggregated reads",
    protocols: ["REST", "GraphQL"],
    color: "#6366f1",
  },
  {
    label: "Application Services",
    detail: "Order, discovery, payment, vendor, and dispatch behavior behind one consistent boundary",
    protocols: ["HTTP", "SQL", "Events"],
    color: "#57f1d6",
  },
  {
    label: "Worker Queue",
    detail: "Jobs scheduled for settlement, notifications, and partner-side operations",
    protocols: ["Enqueue", "Consume"],
    color: "#34d399",
  },
  {
    label: "Background Workers",
    detail: "Retries, idempotency, and failure isolation for async execution",
    protocols: ["REST", "SQL", "Publish"],
    color: "#fb923c",
  },
  {
    label: "Realtime Service",
    detail: "WebSockets for direct session updates such as order and dispatch state",
    protocols: ["WebSockets"],
    color: "#38bdf8",
  },
  {
    label: "MQTT Broker",
    detail: "Topic-based pub/sub for shared broadcast state across subscribed clients",
    protocols: ["MQTT"],
    color: "#a3e635",
  },
  {
    label: "PostgreSQL",
    detail: "Durable order, payment, and fulfillment state plus geospatial queries for discovery",
    protocols: ["SQL"],
    color: "#f59e0b",
  },
  {
    label: "Redis",
    detail: "Session state, cached reads, and short-lived coordination data",
    protocols: ["Cache"],
    color: "#f97316",
  },
  {
    label: "External Integrations",
    detail: "Payment providers, messaging vendors, and partner-side APIs",
    protocols: ["REST", "Webhooks"],
    color: "#57f1d6",
  },
];

const bebeaFlows = [
  {
    title: "Order flow",
    body: "A Mobile Client submits an order through the API Gateway. Application Services write the durable record to PostgreSQL, refresh hot state in Redis, enqueue downstream work, and return quickly. Background Workers then notify vendors, coordinate dispatch, and emit live order status through the Realtime Service.",
  },
  {
    title: "Vendor discovery",
    body: "Discovery reads come through the API Gateway into Application Services backed by PostgreSQL geospatial queries. Redis caches short-lived result sets so nearby-vendor lookups stay fast without turning stale data into a hidden correctness problem.",
  },
  {
    title: "Real-time propagation",
    body: "State changes flow through two deliberate channels. Realtime Service uses WebSockets for direct session synchronization when a user is actively tracking an order. MQTT Broker handles topic-based broadcasts when multiple subscribed clients need the same shared update.",
  },
  {
    title: "External payment integration",
    body: "Payment flows use an async confirmation pattern. Application Services enqueue work, Background Workers call the provider, and webhook or partner responses settle state in PostgreSQL before a user-facing update is published. That keeps external latency and retry behavior out of the request path.",
  },
];

const bebeaProtocolRationale = [
  {
    protocol: "REST",
    reason: "Client-server APIs where request-response is the natural shape of the interaction and broad compatibility with third-party systems matters.",
  },
  {
    protocol: "GraphQL",
    reason: "Used as a GraphQL Gateway (BFF) inside the API Gateway when Web Client reads need aggregated data across Application Services without extra round trips.",
  },
  {
    protocol: "WebSockets",
    reason: "Direct client-server state synchronization for active sessions such as order tracking, rider location, and live status changes where latency must stay low.",
  },
  {
    protocol: "MQTT",
    reason: "Shared topic-based broadcast when multiple subscribed clients need the same lightweight update and reconnect behavior needs to stay efficient.",
  },
];

const bebeaReliabilityPoints = [
  {
    title: "Worker-based background jobs",
    body: "Application Services enqueue heavy operations such as settlement, rider dispatch, and notification fan-out. Background Workers consume them so API response times stay predictable and each job can be retried independently without replaying the whole client request.",
  },
  {
    title: "Idempotent service design",
    body: "Order creation and payment operations carry idempotency keys. Duplicate submissions from client retry logic or network-level flakiness are rejected cleanly at the service boundary without double-processing.",
  },
  {
    title: "Failure visibility",
    body: "Failed jobs carry structured error context, payload identifiers, and retry state. Problems surface through the Worker Queue instead of disappearing silently, which keeps failure isolation and debugging explicit.",
  },
  {
    title: "Cache coherence under load",
    body: "Redis caches use deliberate TTLs matched to data freshness requirements. Discovery results and vendor availability are short-lived. Expired entries degrade gracefully and the system falls back to PostgreSQL rather than surfacing errors to the client.",
  },
];

const ambientBeams = [
  { top: 15, left: 8, width: 34, rotate: 12, delay: "0s" },
  { top: 34, left: 63, width: 24, rotate: -24, delay: "1.7s" },
  { top: 70, left: 18, width: 32, rotate: -7, delay: "2.8s" },
];

const particles = [
  { top: 12, left: 16 },
  { top: 18, left: 72 },
  { top: 32, left: 58 },
  { top: 46, left: 28 },
  { top: 56, left: 78 },
  { top: 67, left: 48 },
  { top: 81, left: 18 },
  { top: 88, left: 66 },
];

const architectureNodes: ArchitectureNode[] = [
  { label: "Mobile Client", x: 12, y: 18, radius: 1.55, delay: 0.15, dx: 2.8, dy: -2.4, fontSize: "2.35" },
  { label: "Web Client", x: 10, y: 48, radius: 1.45, delay: 0.3, dx: 2.8, dy: -2.4, fontSize: "2.35" },
  { label: "API Gateway", x: 36, y: 34, radius: 1.8, delay: 0.45, dx: 2.8, dy: -2.4, fontSize: "2.45" },
  { label: "Application Services", x: 61, y: 28, radius: 1.7, delay: 0.75, dx: 2.8, dy: -2.4, fontSize: "2.0" },
  { label: "External Integrations", x: 115, y: 14, radius: 1.35, delay: 1.18, dx: -3.8, dy: 5.2, fontSize: "1.9", textAnchor: "end" },
  { label: "Worker Queue", x: 43, y: 66, radius: 1.5, delay: 1.0, dx: 2.8, dy: -2.4, fontSize: "2.2" },
  { label: "Background Workers", x: 74, y: 66, radius: 1.55, delay: 1.1, dx: 2.8, dy: -2.4, fontSize: "1.95" },
  { label: "Realtime Service", x: 96, y: 48, radius: 1.5, delay: 0.35, dx: -2.8, dy: -2.4, fontSize: "2.0", textAnchor: "end" },
  { label: "MQTT Broker", x: 24, y: 84, radius: 1.45, delay: 0.65, dx: 2.8, dy: -2.4, fontSize: "2.2" },
  { label: "PostgreSQL", x: 61, y: 88, radius: 1.5, delay: 0.85, dx: 2.8, dy: -2.4, fontSize: "2.2" },
  { label: "Redis", x: 86, y: 84, radius: 1.45, delay: 0.9, dx: 2.8, dy: -2.4, fontSize: "2.35" },
];

const architectureEdges = [
  ["Mobile Client", "API Gateway"],
  ["Web Client", "API Gateway"],
  ["API Gateway", "Application Services"],
  ["Application Services", "PostgreSQL"],
  ["Application Services", "Redis"],
  ["Application Services", "Worker Queue"],
  ["Worker Queue", "Background Workers"],
  ["Background Workers", "External Integrations"],
  ["Background Workers", "PostgreSQL"],
  ["Background Workers", "Realtime Service"],
  ["Background Workers", "MQTT Broker"],
  ["Realtime Service", "Mobile Client"],
  ["Realtime Service", "Web Client"],
  ["MQTT Broker", "Mobile Client"],
  ["MQTT Broker", "Web Client"],
] as const;

const externalNodeLabels = new Set(["External Integrations"]);
const externalEdgeKeys = new Set(["Background Workers->External Integrations"]);

const runtimeLines = [
  "mobile-client --REST--> api-gateway : write request received",
  "web-client --GraphQL--> api-gateway : read model requested through GraphQL Gateway (BFF)",
  "api-gateway --HTTP--> application-services : route, auth, and validation applied",
  "application-services --SQL--> postgresql : durable business state read or written",
  "application-services --cache--> redis : session and hot read state updated",
  "application-services --enqueue--> worker-queue : external job scheduled",
  "worker-queue --consume--> background-workers : async task claimed",
  "background-workers --REST--> external-integrations : partner call executed",
  "background-workers --SQL--> postgresql : integration result and retry state persisted",
  "background-workers --publish--> realtime-service : user-facing status event emitted",
  "realtime-service --WebSockets--> mobile-client : live UI state synchronized",
  "background-workers --publish--> mqtt-broker : shared topic update emitted",
  "mqtt-broker --MQTT--> web-client : subscribed client broadcast delivered",
];

function SectionHeader({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string;
  title: string;
  copy: string;
}) {
  return (
    <div className="max-w-3xl space-y-4">
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="text-[clamp(2rem,4vw,3.3rem)] font-semibold leading-[1.02] tracking-[-0.045em] text-white">
        {title}
      </h2>
      <p className="max-w-2xl text-base leading-8 text-slate-300 md:text-lg">{copy}</p>
    </div>
  );
}

function SurfacePanel({
  className = "",
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return <div className={`surface-panel ${className}`.trim()}>{children}</div>;
}

function MetricCard({
  label,
  value,
  note,
}: {
  label: string;
  value: string;
  note: string;
}) {
  return (
    <SurfacePanel className="p-5">
      <p className="font-mono text-[0.66rem] uppercase tracking-[0.26em] text-slate-400">{label}</p>
      <p className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-white">{value}</p>
      <p className="mt-2 text-sm leading-6 text-slate-400">{note}</p>
    </SurfacePanel>
  );
}

function AmbientBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {ambientBeams.map((beam) => (
        <span
          key={`${beam.top}-${beam.left}`}
          className="network-beam"
          style={
            {
              top: `${beam.top}%`,
              left: `${beam.left}%`,
              width: `${beam.width}%`,
              animationDelay: beam.delay,
              "--beam-rotate": `${beam.rotate}deg`,
            } as CSSProperties
          }
        />
      ))}
      {particles.map((particle) => (
        <motion.span
          key={`${particle.top}-${particle.left}`}
          className="particle-dot"
          style={{ top: `${particle.top}%`, left: `${particle.left}%` }}
          animate={{ opacity: [0.12, 0.42, 0.12], scale: [1, 1.6, 1], y: [0, -10, 0] }}
          transition={{ duration: 7.2, ease: "easeInOut", repeat: Infinity, delay: particle.left / 80 }}
        />
      ))}
    </div>
  );
}

function HeroGraph() {
  const nodeMap = new Map(architectureNodes.map((node) => [node.label, node]));

  return (
    <SurfacePanel className="p-6">
      <div className="terminal-chrome">
        <div className="flex items-center gap-2">
          <span className="window-dot bg-[#f87171]" />
          <span className="window-dot bg-[#fbbf24]" />
          <span className="window-dot bg-[#34d399]" />
        </div>
        <p className="font-mono text-[0.62rem] uppercase tracking-[0.34em] text-slate-400">systems.map</p>
      </div>

      <div className="relative mt-5 overflow-hidden rounded-[26px] border border-white/10 bg-black/35 p-4">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(69,153,255,0.2),transparent_44%),radial-gradient(circle_at_bottom_right,rgba(92,242,211,0.16),transparent_34%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:54px_54px] opacity-25" />

        <svg viewBox="0 0 126 100" className="relative h-[19rem] w-full sm:h-[22rem]">
          <defs>
            <linearGradient id="networkGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#4ea5ff" />
              <stop offset="55%" stopColor="#8e66ff" />
              <stop offset="100%" stopColor="#57f1d6" />
            </linearGradient>
            <filter id="signalGlow" x="-80%" y="-80%" width="260%" height="260%">
              <feGaussianBlur stdDeviation="1.0" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <g opacity="0.9">
            <rect
              x="96"
              y="2.5"
              width="28"
              height="18.5"
              rx="4.5"
              fill="rgba(5, 18, 31, 0.36)"
              stroke="rgba(87, 241, 214, 0.34)"
              strokeDasharray="2.1 1.4"
            />
            <text
              x="99"
              y="7.3"
              fill="#8eeede"
              fontSize="1.8"
              fontFamily="var(--font-ibm-plex-mono)"
              letterSpacing="0.28em"
            >
              external.boundary
            </text>
          </g>

          {architectureEdges.map(([from, to], index) => {
            const start = nodeMap.get(from);
            const end = nodeMap.get(to);
            const isExternalEdge = externalEdgeKeys.has(`${from}->${to}`);

            if (!start || !end) {
              return null;
            }

            return (
              <motion.path
                key={`${from}-${to}`}
                d={`M${start.x},${start.y} L${end.x},${end.y}`}
                stroke={isExternalEdge ? "rgba(87, 241, 214, 0.84)" : "url(#networkGradient)"}
                strokeLinecap="round"
                strokeWidth={isExternalEdge ? 0.5 : 0.42}
                strokeDasharray={isExternalEdge ? "2 1.5" : undefined}
                fill="none"
                initial={{ pathLength: 0, opacity: 0.14 }}
                whileInView={{ pathLength: 1, opacity: 0.76 }}
                viewport={VIEWPORT}
                transition={{ duration: 1.05, delay: index * 0.09, ease: EASING }}
              />
            );
          })}

          {/* Signal pulses traveling along edges */}
          {architectureEdges.map(([from, to], index) => {
            const start = nodeMap.get(from);
            const end = nodeMap.get(to);
            const isExternalEdge = externalEdgeKeys.has(`${from}->${to}`);
            if (!start || !end) return null;
            return (
              <motion.circle
                key={`pulse-${from}-${to}`}
                r="1.1"
                fill={isExternalEdge ? "#57f1d6" : "#4ea5ff"}
                filter="url(#signalGlow)"
                initial={{ cx: start.x, cy: start.y, opacity: 0 }}
                animate={{
                  cx: [start.x, end.x, end.x],
                  cy: [start.y, end.y, end.y],
                  opacity: [0, 0.9, 0],
                }}
                transition={{
                  duration: 2.6,
                  repeat: Infinity,
                  delay: index * 0.52,
                  ease: "linear",
                  times: [0, 0.86, 1],
                }}
              />
            );
          })}

          {architectureNodes.map((node) => {
            const isExternalNode = externalNodeLabels.has(node.label);

            return (
              <g key={node.label}>
                <motion.circle
                  cx={node.x}
                  cy={node.y}
                  r={node.radius * 2.4}
                  fill={isExternalNode ? "rgba(87, 241, 214, 0.16)" : "rgba(78, 165, 255, 0.13)"}
                  style={{ transformOrigin: `${node.x}px ${node.y}px` }}
                  animate={{ scale: [1, 1.65, 1], opacity: [0.16, 0.38, 0.16] }}
                  transition={{ duration: 3.3, ease: "easeInOut", repeat: Infinity, delay: node.delay }}
                />
                <circle cx={node.x} cy={node.y} r={node.radius} fill={isExternalNode ? "#d9fff8" : "#d7e5ff"} />
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={node.radius * 0.64}
                  fill={isExternalNode ? "#57f1d6" : "#4ea5ff"}
                />
                <text
                  x={node.x + (node.dx ?? (isExternalNode ? 4.2 : 2.8))}
                  y={node.y + (node.dy ?? (isExternalNode ? 5.2 : -2.4))}
                  textAnchor={node.textAnchor ?? (isExternalNode ? "end" : "start")}
                  fill={isExternalNode ? "#c8fff4" : "#d0dcf7"}
                  fontSize={node.fontSize ?? (isExternalNode ? "2.15" : "2.9")}
                  fontFamily="var(--font-ibm-plex-mono)"
                >
                  {node.label}
                </text>
              </g>
            );
          })}
        </svg>

        <div className="relative z-10 mt-3 flex flex-wrap gap-3">
          {["REST", "GraphQL BFF", "WebSockets", "MQTT", "PostgreSQL", "Redis"].map((protocol) => (
            <span
              key={protocol}
              className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-2 font-mono text-[0.65rem] uppercase tracking-[0.24em] text-slate-200"
            >
              {protocol}
            </span>
          ))}
        </div>
      </div>
    </SurfacePanel>
  );
}

function RuntimePanel() {
  return (
    <SurfacePanel className="p-5">
      <div className="terminal-chrome">
        <div className="flex items-center gap-2">
          <span className="window-dot bg-[#f87171]" />
          <span className="window-dot bg-[#fbbf24]" />
          <span className="window-dot bg-[#34d399]" />
        </div>
        <p className="font-mono text-[0.62rem] uppercase tracking-[0.34em] text-slate-400">runtime.flow</p>
      </div>

      <div className="mt-5 space-y-3 font-mono text-xs leading-6 text-slate-300 sm:text-sm">
        {runtimeLines.map((line, index) => (
          <motion.div
            key={line}
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.65, delay: index * 0.08, ease: EASING }}
            className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3"
          >
            <span className="mr-3 text-sky-300">[{String(index + 1).padStart(2, "0")}]</span>
            {line}
          </motion.div>
        ))}
      </div>
    </SurfacePanel>
  );
}

export default function Home() {
  const [activeSection, setActiveSection] = useState("top");

  useEffect(() => {
    const sectionIds = ["about", "philosophy", "journey", "systems", "protocols", "architecture", "skills", "work", "services", "contact"];
    const elements = sectionIds.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible.length > 0) setActiveSection(visible[0].target.id);
      },
      { threshold: 0.25, rootMargin: "-80px 0px -60% 0px" },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="relative isolate overflow-hidden">
      <AmbientBackground />

      <motion.header
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: EASING }}
        className="sticky top-0 z-50 border-b border-white/6 bg-[#0b0b0f]/80 backdrop-blur-xl"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
          <a href="#top" className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl border border-sky-400/30 bg-sky-400/10 font-mono text-sm font-semibold text-sky-200">
              PM
            </span>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-white">Phenius Muthomi</p>
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.24em] text-slate-400">Systems Architect</p>
            </div>
          </a>

          <nav className="hidden items-center gap-6 xl:flex">
            {navigation.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`nav-link${activeSection === item.href.replace("#", "") ? " nav-link-active" : ""}`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </motion.header>

      <div id="top" className="mx-auto flex max-w-7xl flex-col gap-28 px-6 pb-24 pt-12 md:gap-36 md:px-10 md:pt-16">
        <motion.section
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.08,
                delayChildren: 0.06,
              },
            },
          }}
          className="grid min-h-[calc(100svh-7rem)] items-center gap-12 xl:grid-cols-[1.02fr_0.98fr]"
        >
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 22 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASING } },
            }}
            className="max-w-3xl space-y-8"
          >
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-4 py-2">
                <span className="h-2 w-2 rounded-full bg-emerald-400" style={{ boxShadow: "0 0 8px rgba(52,211,153,0.85)" }} />
                <span className="font-mono text-[0.65rem] uppercase tracking-[0.26em] text-emerald-300">Available for opportunities</span>
              </div>
              {heroHighlights.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 font-mono text-[0.68rem] uppercase tracking-[0.24em] text-slate-300"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="space-y-6">
              <h1 className="font-mono text-sm uppercase tracking-[0.32em] text-sky-300">
                Phenius Muthomi &nbsp;·&nbsp; Nairobi, Kenya
              </h1>
              <h2 className="max-w-4xl text-[clamp(2.3rem,4.4vw,4.2rem)] font-semibold leading-[0.95] tracking-[-0.06em] bg-gradient-to-br from-white via-blue-100 to-sky-400 bg-clip-text text-transparent">
                Senior Software Engineer &amp; Systems Architect
              </h2>
              <p className="max-w-3xl text-xl leading-9 text-slate-300 md:text-2xl">
                I design and build production systems where clients communicate through API Gateways, Application
                Services own business logic and state, and async work moves through Worker Queues toward real-time delivery.
              </p>
              <div className="max-w-3xl space-y-5 text-base leading-8 text-slate-400 md:text-lg">
                <p>
                  Hi, I&apos;m Phenius Muthomi - a Computer Science graduate and software engineer with experience building fintech
                  systems, mobile banking apps, integration platforms, digital payment systems, and distributed backend
                  infrastructure.
                </p>
                <p>
                  I work across React Native, Kotlin, Swift, Next.js, TypeScript, Node.js, Python, Java, REST APIs,
                  GraphQL, WebSockets, and MQTT. That makes me useful both to teams hiring a senior software engineer
                  across the stack and to founders who need a founding engineer to move from idea to production.
                </p>
                <p>
                  My work sits at the intersection of software engineering, systems architecture, networking, and
                  platform design. I design systems where Mobile Clients and Web Clients enter through an API Gateway,
                  Application Services own business logic and state in PostgreSQL and Redis, Background Workers consume
                  jobs from a Worker Queue, and live updates reach clients through a Realtime Service or MQTT Broker
                  when the product actually needs them.
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <a href="#work" className="button-primary">
                View My Work
              </a>
              <a href="#contact" className="button-secondary">
                Let&apos;s Connect
              </a>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              {heroStats.map((metric) => (
                <MetricCard key={metric.label} {...metric} />
              ))}
            </div>

            <motion.div
              className="scroll-cue flex items-center gap-2.5"
              animate={{ y: [0, 7, 0], opacity: [0.45, 0.9, 0.45] }}
              transition={{ duration: 2.4, ease: "easeInOut", repeat: Infinity }}
            >
              <span className="font-mono text-[0.6rem] uppercase tracking-[0.28em] text-slate-500">Scroll to explore</span>
              <svg className="h-4 w-4 text-slate-500" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
              </svg>
            </motion.div>
          </motion.div>

          <motion.div
            variants={{
              hidden: { opacity: 0, y: 24 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASING } },
            }}
            className="grid gap-6"
          >
            <HeroGraph />
            <RuntimePanel />
          </motion.div>
        </motion.section>

        <motion.section
          id="about"
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
          }}
          className="scroll-mt-28 space-y-10"
        >
          <motion.div variants={{ hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASING } } }}>
            <SectionHeader
              eyebrow="About"
              title="An engineer focused on connected software systems"
              copy="I am a senior engineer with a background in Computer Science and a career spanning integration engineering, Android engineering, iOS engineering, fintech platforms, startup systems, and mobile product delivery. The throughline is connected software: Mobile Clients and Web Clients entering through API Gateway boundaries, Application Services coordinating business logic, Background Workers handling async integration work, and real-time layers keeping distributed clients in sync."
            />
          </motion.div>

          <div className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
            <motion.div variants={{ hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASING } } }}>
              <SurfacePanel className="h-full p-7">
                <p className="text-lg leading-8 text-slate-300">
                  I have built systems that handle financial transactions, third-party integrations, mobile wallets,
                  distributed services, real-time communication, and backend infrastructure. I do not think about
                  products as isolated screens or isolated endpoints. I think about how Mobile Clients, Web Clients,
                  Application Services, data stores, and External Integrations behave as one production system.
                </p>
              </SurfacePanel>
            </motion.div>

            <motion.div
              variants={{ hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASING } } }}
              className="grid gap-4 sm:grid-cols-2"
            >
              {aboutPoints.map((item) => (
                <SurfacePanel key={item} className="p-5">
                  <p className="font-mono text-[0.68rem] uppercase tracking-[0.22em] text-slate-300">{item}</p>
                </SurfacePanel>
              ))}
            </motion.div>
          </div>
        </motion.section>

        <motion.section
          id="philosophy"
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
          }}
          className="scroll-mt-28 space-y-10"
        >
          <motion.div variants={{ hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASING } } }}>
            <SectionHeader
              eyebrow="Engineering Philosophy"
              title="How I Think About Software"
              copy="Modern software is not just code running in isolation. It is an ecosystem of clients, APIs, services, brokers, databases, devices, and networks communicating continuously. Strong engineering requires understanding how systems are structured, how services communicate, how failures propagate, and how architecture supports scale, maintainability, and integration."
            />
          </motion.div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {philosophyPoints.map((item, index) => (
              <motion.div
                key={item.title}
                variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASING } } }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25, ease: EASING }}
              >
                <SurfacePanel className="h-full p-6">
                  <p className="font-mono text-[0.6rem] tracking-[0.28em] text-slate-600">{String(index + 1).padStart(2, "0")}</p>
                  <h3 className="mt-2 text-xl font-semibold tracking-[-0.03em] text-white">{item.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-slate-300">{item.body}</p>
                </SurfacePanel>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          id="journey"
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08, delayChildren: 0.06 } },
          }}
          className="scroll-mt-28 space-y-10"
        >
          <motion.div variants={{ hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASING } } }}>
            <SectionHeader
              eyebrow="Career Journey"
              title="A career shaped by communication-heavy systems"
              copy="Across transport integrations, regulated fintech, mobile banking, and startup platform design, the common pattern has been software that must move reliably from client requests through application services into data stores, background processing, and external systems."
            />
          </motion.div>

          <div className="relative pl-6 before:absolute before:bottom-0 before:left-[9px] before:top-0 before:w-px before:bg-gradient-to-b before:from-sky-400/60 before:via-white/10 before:to-transparent md:pl-10">
            <div className="space-y-6">
              {timeline.map((entry) => (
                <motion.article
                  key={`${entry.company}-${entry.role}`}
                  variants={{ hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASING } } }}
                  className="relative"
                >
                  <span className="absolute -left-[22px] top-8 h-4 w-4 rounded-full border border-sky-400/50 bg-sky-400/20 md:-left-[38px]" />
                  <SurfacePanel className="p-7">
                    <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                      <div className="max-w-3xl">
                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-5">
                          {entry.logo ? (
                            <div
                              className={`flex h-16 w-28 items-center justify-center rounded-[20px] border border-white/12 bg-white px-3 py-3 shadow-[0_16px_32px_rgba(0,0,0,0.18)] ${entry.logo.frameClassName ?? ""}`.trim()}
                            >
                              <Image
                                src={entry.logo.src}
                                alt={entry.logo.alt}
                                width={160}
                                height={72}
                                sizes="112px"
                                unoptimized={entry.logo.src.endsWith(".svg")}
                                className={`max-h-full max-w-full object-contain ${entry.logo.imageClassName ?? "h-10 w-auto"}`.trim()}
                              />
                            </div>
                          ) : null}
                          <p className="font-mono text-xs uppercase tracking-[0.28em] text-sky-300">{entry.company}</p>
                        </div>
                        <h3 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-white">{entry.role}</h3>
                        <p className="mt-4 text-base leading-8 text-slate-300">{entry.summary}</p>
                        {entry.links?.length ? (
                          <div className="mt-5 flex flex-wrap gap-3">
                            {entry.links.map((link) => (
                              <a
                                key={link.href}
                                href={link.href}
                                target="_blank"
                                rel="noreferrer"
                                className="tech-chip"
                              >
                                {link.label}
                              </a>
                            ))}
                          </div>
                        ) : null}
                      </div>
                      <p className="max-w-sm text-sm leading-7 text-slate-400">{entry.callout}</p>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-3">
                      {entry.focus.map((focus) => (
                        <span key={focus} className="tech-chip">
                          {focus}
                        </span>
                      ))}
                    </div>
                  </SurfacePanel>
                </motion.article>
              ))}
            </div>
          </div>
        </motion.section>

        <motion.section
          id="systems"
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
          }}
          className="scroll-mt-28 space-y-10"
        >
          <motion.div variants={{ hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASING } } }}>
            <SectionHeader
              eyebrow="Systems Architecture & Distributed Communication"
              title="Designing Systems That Communicate"
              copy="I design systems where Mobile Clients and Web Clients enter through an API Gateway, Application Services own business behavior and state, Worker Queue and Background Workers absorb async work, and live updates flow through a Realtime Service or MQTT Broker depending on whether the problem is direct state synchronization or topic-based broadcast. When a product needs aggregated client reads, GraphQL stays inside the API Gateway as a BFF instead of becoming a separate service boundary."
            />
          </motion.div>

          <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
            <motion.div variants={{ hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASING } } }}>
              <SurfacePanel className="h-full p-7">
                <p className="text-lg leading-8 text-slate-300">
                  I care about how clients communicate through an API Gateway, how Application Services own business
                  rules, how durable state lives in PostgreSQL, how Redis holds hot state and session data, how async
                  work moves through a Worker Queue into Background Workers, and how External Integrations are isolated
                  from the request path without becoming invisible operational risk.
                </p>

                <div className="mt-8 rounded-[24px] border border-white/8 bg-black/25 p-5 font-mono text-xs leading-7 text-slate-300">
                  <p className="text-sky-300">mobile-client / web-client {"->"} api-gateway {"->"} application-services {"->"} postgresql / redis {"->"} worker-queue {"->"} background-workers {"->"} external-integrations {"->"} realtime-service / mqtt-broker</p>
                  <p className="mt-3">GraphQL exists here as a GraphQL Gateway (BFF) inside the API Gateway for aggregated reads, not as a separate internal service boundary.</p>
                </div>

                <div className="mt-4 rounded-[24px] border border-white/8 bg-black/25 p-5 font-mono text-xs leading-7 text-slate-300">
                  <p className="text-sky-300">state ownership</p>
                  <p className="mt-3">application-services {"->"} postgresql : durable business state, transactional records, geospatial queries</p>
                  <p>application-services {"->"} redis : sessions, cache, and short-lived coordination state</p>
                  <p>worker-queue {"->"} background-workers : jobs consumed with retry semantics, idempotency, and failure isolation</p>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  {architectureDecisions.map((item) => (
                    <span key={item} className="tech-chip">
                      {item}
                    </span>
                  ))}
                </div>
              </SurfacePanel>
            </motion.div>

            <motion.div
              variants={{ hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASING } } }}
              className="grid gap-4 sm:grid-cols-2"
            >
              {communicationCards.map((item) => (
                <motion.div key={item.title} whileHover={{ y: -4 }} transition={{ duration: 0.25, ease: EASING }}>
                  <SurfacePanel className="h-full p-6">
                    <p className="font-mono text-[0.68rem] uppercase tracking-[0.26em] text-slate-400">{item.title}</p>
                    <p className="mt-4 text-sm leading-7 text-slate-300">{item.body}</p>
                  </SurfacePanel>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </motion.section>

        <motion.section
          id="protocols"
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
          }}
          className="scroll-mt-28 space-y-10"
        >
          <motion.div variants={{ hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASING } } }}>
            <SectionHeader
              eyebrow="Protocols, APIs & Integration Expertise"
              title="Protocols, APIs & Interoperability"
              copy="This is where architecture becomes operational reality: choosing the right communication style, exposing safe contracts, integrating heterogeneous systems, and keeping the platform understandable as complexity grows."
            />
          </motion.div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {protocolCards.map((card) => (
              <motion.div
                key={card.name}
                variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASING } } }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25, ease: EASING }}
              >
                <SurfacePanel className="h-full p-6">
                  <p className="font-mono text-[0.68rem] uppercase tracking-[0.26em] text-slate-400">{card.name}</p>
                  <h3 className="mt-3 text-xl font-semibold tracking-[-0.03em] text-white">{card.subtitle}</h3>
                  <div className="mt-5 space-y-2">
                    {card.points.map((point) => (
                      <p key={point} className="text-sm leading-7 text-slate-300">
                        {point}
                      </p>
                    ))}
                  </div>
                </SurfacePanel>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          id="architecture"
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
          }}
          className="scroll-mt-28 space-y-10"
        >
          <motion.div variants={{ hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASING } } }}>
            <SectionHeader
              eyebrow="Real System Architecture"
              title="Bebea: A Production System Designed From First Principles"
              copy="Bebea is a neighborhood commerce platform connecting customers, vendors, and riders through Mobile Client and Web Client flows, an API Gateway, Application Services, durable state, async processing, and live delivery updates. This section shows the actual runtime shape rather than a generic architecture sketch."
            />
          </motion.div>

          {/* Layer diagram + flow explanations */}
          <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
            <motion.div variants={{ hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASING } } }}>
              <SurfacePanel className="h-full p-6">
                <div className="terminal-chrome">
                  <div className="flex items-center gap-2">
                    <span className="window-dot bg-[#f87171]" />
                    <span className="window-dot bg-[#fbbf24]" />
                    <span className="window-dot bg-[#34d399]" />
                  </div>
                  <p className="font-mono text-[0.62rem] uppercase tracking-[0.34em] text-slate-400">bebea.architecture</p>
                </div>

                <div className="mt-6 space-y-1">
                  {bebeaArchitectureLayers.map((layer, index) => (
                    <div key={layer.label}>
                      <motion.div
                        initial={{ opacity: 0, x: -12 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={VIEWPORT}
                        transition={{ duration: 0.55, delay: index * 0.07, ease: EASING }}
                        className="flex flex-wrap items-center gap-3 rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-3"
                      >
                        <span
                          className="w-[9.5rem] shrink-0 font-mono text-[0.72rem] font-semibold uppercase tracking-[0.18em]"
                          style={{ color: layer.color }}
                        >
                          {layer.label}
                        </span>
                        <span className="min-w-0 flex-1 font-mono text-[0.72rem] leading-6 text-slate-400">{layer.detail}</span>
                        <div className="flex flex-wrap gap-1.5">
                          {layer.protocols.map((p) => (
                            <span
                              key={p}
                              className="rounded-full border px-2 py-0.5 font-mono text-[0.58rem] uppercase tracking-[0.18em]"
                              style={{ borderColor: `${layer.color}40`, color: layer.color }}
                            >
                              {p}
                            </span>
                          ))}
                        </div>
                      </motion.div>
                      {index < bebeaArchitectureLayers.length - 1 && (
                        layer.label === "Worker Queue" ? (
                          <div className="flex items-center gap-2 pl-[1.1rem] py-0.5">
                            <span className="font-mono text-[0.65rem] leading-5 text-emerald-400/70">│</span>
                            <span className="rounded-full border border-emerald-400/25 bg-emerald-400/8 px-2 py-0.5 font-mono text-[0.58rem] uppercase tracking-[0.18em] text-emerald-400/80">
                              enqueue → consume
                            </span>
                          </div>
                        ) : (
                          <div className="flex justify-start pl-[1.35rem]">
                            <span className="font-mono text-[0.7rem] leading-5 text-slate-600">│</span>
                          </div>
                        )
                      )}
                    </div>
                  ))}
                </div>
              </SurfacePanel>
            </motion.div>

            <motion.div
              variants={{ hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASING } } }}
              className="grid gap-4 sm:grid-cols-2"
            >
              {bebeaFlows.map((flow) => (
                <motion.div key={flow.title} whileHover={{ y: -4 }} transition={{ duration: 0.25, ease: EASING }}>
                  <SurfacePanel className="h-full p-5">
                    <p className="font-mono text-[0.66rem] uppercase tracking-[0.26em] text-slate-400">{flow.title}</p>
                    <p className="mt-3 text-sm leading-7 text-slate-300">{flow.body}</p>
                  </SurfacePanel>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Protocol rationale + Reliability */}
          <div className="grid gap-6 xl:grid-cols-2">
            <motion.div variants={{ hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASING } } }}>
              <SurfacePanel className="h-full p-7">
                <p className="font-mono text-[0.68rem] uppercase tracking-[0.28em] text-sky-300">Protocol selection rationale</p>
                <p className="mt-3 text-sm leading-7 text-slate-400">
                  Each protocol in Bebea was chosen for a specific behavioral reason, not convenience.
                </p>
                <div className="mt-6 space-y-5">
                  {bebeaProtocolRationale.map((item) => (
                    <div key={item.protocol} className="flex gap-4">
                      <span className="mt-0.5 shrink-0 rounded-md border border-sky-400/25 bg-sky-400/10 px-2 py-0.5 font-mono text-[0.62rem] uppercase tracking-[0.2em] text-sky-300">
                        {item.protocol}
                      </span>
                      <p className="text-sm leading-7 text-slate-300">{item.reason}</p>
                    </div>
                  ))}
                </div>
              </SurfacePanel>
            </motion.div>

            <motion.div variants={{ hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASING } } }}>
              <SurfacePanel className="h-full p-7">
                <p className="font-mono text-[0.68rem] uppercase tracking-[0.28em] text-emerald-300">Reliability & observability</p>
                <p className="mt-3 text-sm leading-7 text-slate-400">
                  Operational concerns addressed at the design level, not bolted on after the fact.
                </p>
                <div className="mt-6 space-y-5">
                  {bebeaReliabilityPoints.map((item) => (
                    <div key={item.title}>
                      <p className="font-mono text-[0.68rem] uppercase tracking-[0.22em] text-slate-300">{item.title}</p>
                      <p className="mt-2 text-sm leading-7 text-slate-400">{item.body}</p>
                    </div>
                  ))}
                </div>
              </SurfacePanel>
            </motion.div>
          </div>
        </motion.section>

        <motion.section
          id="skills"
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
          }}
          className="scroll-mt-28 space-y-10"
        >
          <motion.div variants={{ hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASING } } }}>
            <SectionHeader
              eyebrow="Technical Skills"
              title="A skill set built for real platforms, not isolated tasks"
              copy="The value of this stack is not breadth for its own sake. It is the ability to move across mobile, backend, integration, communication, and architecture layers while keeping the whole system in view."
            />
          </motion.div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {skillGroups.map((group, index) => (
              <motion.div
                key={group.title}
                variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASING } } }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25, ease: EASING }}
              >
                <SurfacePanel className="h-full p-6">
                  <div
                    className="mb-5 h-px rounded-full"
                    style={{ background: `linear-gradient(90deg, ${skillGroupAccentColors[index]}, transparent)` }}
                  />
                  <h3 className="text-xl font-semibold tracking-[-0.03em] text-white">{group.title}</h3>
                  <div className="mt-5 flex flex-wrap gap-3">
                    {group.items.map((item) => (
                      <span key={item} className="tech-chip">
                        {item}
                      </span>
                    ))}
                  </div>
                </SurfacePanel>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          id="work"
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
          }}
          className="scroll-mt-28 space-y-10"
        >
          <motion.div variants={{ hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASING } } }}>
            <SectionHeader
              eyebrow="Featured Work"
              title="Projects that demonstrate product delivery and systems depth"
              copy="The strongest signal in my work is not just what was shipped, but how each product moved from client requests through an API Gateway and Application Services into data stores, background processing, and external integrations."
            />
          </motion.div>

          <div className="grid gap-5 xl:grid-cols-2">
            {featuredWork.map((project) => (
              <motion.article
                key={project.name}
                variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0, transition: { duration: 0.68, ease: EASING } } }}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.25, ease: EASING }}
                className="h-full"
              >
                <div className="shimmer-wrap h-full">
                  <SurfacePanel className="h-full p-7">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex items-center gap-4">
                        {project.logo && (
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-white/[0.06]">
                            <Image
                              src={project.logo.src}
                              alt={project.logo.alt}
                              width={40}
                              height={40}
                              className="h-10 w-10 object-contain"
                            />
                          </div>
                        )}
                        <div>
                          <p className="font-mono text-[0.68rem] uppercase tracking-[0.28em] text-sky-300">Featured project</p>
                          <h3 className="mt-1 text-3xl font-semibold tracking-[-0.05em] text-white">{project.name}</h3>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {project.protocols.map((tag) => (
                          <span
                            key={`${project.name}-${tag}`}
                            className="rounded-full border border-white/10 px-3 py-1 font-mono text-[0.62rem] uppercase tracking-[0.22em] text-slate-400"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <p className="mt-5 text-base leading-8 text-slate-300">{project.description}</p>

                    <div className="mt-6 space-y-4 text-sm leading-7 text-slate-300">
                      <p>
                        <span className="text-slate-500">Problem:</span> {project.problem}
                      </p>
                      <p>
                        <span className="text-slate-500">Role:</span> {project.role}
                      </p>
                      <p>
                        <span className="text-slate-500">Communication challenge:</span> {project.communicationChallenge}
                      </p>
                      <p>
                        <span className="text-slate-500">Architecture decision:</span> {project.architectureDecision}
                      </p>
                    </div>

                    <div className="mt-6 flex flex-wrap gap-3">
                      {project.stack.map((item) => (
                        <span key={item} className="tech-chip">
                          {item}
                        </span>
                      ))}
                    </div>

                    {project.links && project.links.length > 0 && (
                      <div className="mt-6 flex flex-wrap gap-3 border-t border-white/6 pt-5">
                        {project.links.map((link) => (
                          <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-1.5 rounded-full border border-sky-400/20 bg-sky-400/8 px-4 py-2 font-mono text-[0.65rem] uppercase tracking-[0.22em] text-sky-300 transition duration-200 hover:border-sky-400/40 hover:bg-sky-400/14 hover:text-sky-200"
                          >
                            {link.label}
                            <svg className="h-3 w-3 opacity-60" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                            </svg>
                          </a>
                        ))}
                      </div>
                    )}
                  </SurfacePanel>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.section>

        <motion.section
          id="founder"
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
          }}
          className="scroll-mt-28 space-y-10"
        >
          <motion.div variants={{ hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASING } } }}>
            <SectionHeader
              eyebrow="Founder Story"
              title="Founder&apos;s Mindset"
              copy="I founded Bebea, a startup focused on building neighborhood commerce infrastructure. That experience is proof that I can design from first principles, own architecture decisions, move from concept to product, and think beyond tickets into operations, product mechanics, and business impact."
            />
          </motion.div>

          <div className="grid gap-6 xl:grid-cols-[1fr_0.95fr]">
            <motion.div variants={{ hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASING } } }}>
              <SurfacePanel className="h-full p-7">
                <p className="text-lg leading-8 text-slate-300">
                  Bebea sharpened my ability to think like both engineer and operator. It required product judgment,
                  architecture ownership, communication design, and execution discipline across Mobile Client and Web
                  Client flows, Application Services, PostgreSQL-backed state, Background Workers, and real-time
                  delivery behavior.
                </p>
              </SurfacePanel>
            </motion.div>

            <motion.div
              variants={{ hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASING } } }}
              className="grid gap-4 sm:grid-cols-2"
            >
              {founderPoints.map((point) => (
                <SurfacePanel key={point} className="p-5">
                  <p className="text-sm leading-7 text-slate-300">{point}</p>
                </SurfacePanel>
              ))}
            </motion.div>
          </div>
        </motion.section>

        <motion.section
          id="ai"
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
          }}
          className="scroll-mt-28 space-y-10"
        >
          <motion.div variants={{ hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASING } } }}>
            <SectionHeader
              eyebrow="AI-Augmented Engineering"
              title="AI as an Engineering Multiplier"
              copy="I actively use AI in my workflow for debugging, iteration, architecture exploration, code acceleration, and reducing feedback loops. AI does not replace engineering judgment. It amplifies it."
            />
          </motion.div>

          <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
            <motion.div variants={{ hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASING } } }}>
              <SurfacePanel className="h-full p-7">
                <div className="terminal-chrome">
                  <div className="flex items-center gap-2">
                    <span className="window-dot bg-[#f87171]" />
                    <span className="window-dot bg-[#fbbf24]" />
                    <span className="window-dot bg-[#34d399]" />
                  </div>
                  <p className="font-mono text-[0.62rem] uppercase tracking-[0.34em] text-slate-400">ai.multiplier</p>
                </div>

                <div className="mt-6 space-y-3">
                  {aiPoints.map((point, index) => (
                    <motion.div
                      key={point}
                      initial={{ opacity: 0, x: -16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={VIEWPORT}
                      transition={{ duration: 0.64, delay: index * 0.08, ease: EASING }}
                      className="rounded-2xl border border-white/8 bg-white/[0.03] px-4 py-4"
                    >
                      <p className="font-mono text-[0.68rem] uppercase tracking-[0.22em] text-sky-300">{`Step ${index + 1}`}</p>
                      <p className="mt-2 text-sm leading-7 text-slate-300">{point}</p>
                    </motion.div>
                  ))}
                </div>
              </SurfacePanel>
            </motion.div>

            <motion.div variants={{ hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASING } } }}>
              <SurfacePanel className="h-full p-7">
                <p className="font-mono text-[0.68rem] uppercase tracking-[0.28em] text-slate-400">Engineering judgment</p>
                <p className="mt-5 text-2xl font-semibold leading-tight tracking-[-0.04em] text-white">
                  The tool changes. The responsibility stays with the engineer.
                </p>
                <p className="mt-5 text-base leading-8 text-slate-300">
                  The value of AI is speed with context, not speed without thought. I use it to widen exploration,
                  accelerate delivery, and tighten loops around debugging and architecture decisions while keeping quality
                  and system behavior in focus.
                </p>
              </SurfacePanel>
            </motion.div>
          </div>
        </motion.section>

        <motion.section
          id="services"
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
          }}
          className="scroll-mt-28 space-y-10"
        >
          <motion.div variants={{ hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASING } } }}>
            <SectionHeader
              eyebrow="Who I Help"
              title="For founders, startups, and teams that need an engineer who can start from zero"
              copy="I work with founders who need help turning an idea into a real product, with startups that need a founding engineer or senior engineer across mobile and backend, and with teams building fintech or integration-heavy platforms where API boundaries, data ownership, and runtime reliability all matter."
            />
          </motion.div>

          <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
            <motion.div
              variants={{ hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASING } } }}
              className="grid gap-4"
            >
              {engagementTracks.map((track) => (
                <motion.div key={track.title} whileHover={{ y: -4 }} transition={{ duration: 0.25, ease: EASING }}>
                  <SurfacePanel className="h-full p-6">
                    <h3 className="text-xl font-semibold tracking-[-0.03em] text-white">{track.title}</h3>
                    <p className="mt-4 text-sm leading-7 text-slate-300">{track.body}</p>
                    <div className="mt-5 flex flex-wrap gap-3">
                      {track.chips.map((chip) => (
                        <span key={`${track.title}-${chip}`} className="tech-chip">
                          {chip}
                        </span>
                      ))}
                    </div>
                  </SurfacePanel>
                </motion.div>
              ))}
            </motion.div>

            <motion.div variants={{ hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASING } } }}>
              <SurfacePanel className="h-full p-7">
                <p className="font-mono text-[0.68rem] uppercase tracking-[0.28em] text-sky-300">Typical fit</p>
                <h3 className="mt-4 text-2xl font-semibold tracking-[-0.04em] text-white">
                  Senior engineering for mobile clients, backend services, and integration-heavy systems
                </h3>
                <p className="mt-5 text-base leading-8 text-slate-300">
                  If a team needs one engineer who can reason from Mobile Client and Web Client behavior down to API
                  Gateway contracts, Application Services, data stores, background jobs, and integration boundaries,
                  this is the kind of work I do. The toolchain may be React Native, Kotlin, Swift, Next.js, Node.js,
                  Python, or Java, but the value is keeping the system coherent as it grows.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  {serviceSearchTags.map((tag) => (
                    <span key={tag} className="tech-chip">
                      {tag}
                    </span>
                  ))}
                </div>
              </SurfacePanel>
            </motion.div>
          </div>
        </motion.section>

        <motion.section
          id="contact"
          initial="hidden"
          whileInView="visible"
          viewport={VIEWPORT}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08, delayChildren: 0.06 } },
          }}
          className="scroll-mt-28"
        >
          <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
            {/* Left: CTA, what I'm open to, social links */}
            <motion.div variants={{ hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASING } } }}>
              <SurfacePanel className="h-full p-8 md:p-10">
                <span className="eyebrow">Contact</span>
                <h2 className="mt-4 text-[clamp(1.9rem,4vw,3.4rem)] font-semibold leading-[1.02] tracking-[-0.05em] text-white">
                  Interested in building reliable platforms or connected systems? Let&apos;s talk.
                </h2>
                <p className="mt-5 text-base leading-8 text-slate-300">
                  Available for roles where engineering judgment, cross-platform depth, and system-level thinking matter from day one.
                </p>

                <div className="mt-8 space-y-4">
                  {[
                    "Founding engineer or first technical hire",
                    "Senior mobile and backend engineering",
                    "Systems architecture and API design",
                    "Fintech, integration-heavy, and real-time platforms",
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <span className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" style={{ boxShadow: "0 0 6px rgba(78,165,255,0.7)" }} />
                      <p className="text-sm leading-7 text-slate-300">{item}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-10 flex flex-wrap gap-3">
                  <a href="https://github.com/Finie" className="button-secondary">GitHub</a>
                  <a href="https://www.linkedin.com/in/phenius-muthomi-558aa7142/" className="button-secondary">LinkedIn</a>
                </div>
              </SurfacePanel>
            </motion.div>

            {/* Right: Availability + direct contact */}
            <motion.div
              variants={{ hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASING } } }}
              className="flex flex-col gap-4"
            >
              {/* Availability status */}
              <SurfacePanel className="p-6">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" style={{ boxShadow: "0 0 8px rgba(52,211,153,0.85)" }} />
                  <p className="font-mono text-[0.65rem] uppercase tracking-[0.26em] text-emerald-300">Available for opportunities</p>
                </div>
                <p className="mt-3 text-sm leading-7 text-slate-400">
                  Open to full-time, contract, and founding engineer roles. Responding to serious inquiries.
                </p>
              </SurfacePanel>

              {/* Email */}
              <a
                href="mailto:finiephenius@gmail.com"
                className="group rounded-[28px] border border-white/10 bg-white/[0.04] p-6 transition duration-300 hover:border-sky-400/30 hover:bg-white/[0.07]"
              >
                <p className="font-mono text-[0.66rem] uppercase tracking-[0.28em] text-slate-400">Email</p>
                <p className="mt-3 break-all text-lg font-semibold tracking-[-0.03em] text-white">finiephenius@gmail.com</p>
                <p className="mt-3 font-mono text-xs text-sky-400 transition duration-200 group-hover:text-sky-300">Send a message →</p>
              </a>

              {/* Phone */}
              <a
                href="tel:+254715438186"
                className="group rounded-[28px] border border-white/10 bg-white/[0.04] p-6 transition duration-300 hover:border-sky-400/30 hover:bg-white/[0.07]"
              >
                <p className="font-mono text-[0.66rem] uppercase tracking-[0.28em] text-slate-400">Phone</p>
                <p className="mt-3 text-lg font-semibold tracking-[-0.03em] text-white">+254 715 438 186</p>
                <p className="mt-3 font-mono text-xs text-sky-400 transition duration-200 group-hover:text-sky-300">Call or WhatsApp →</p>
              </a>
            </motion.div>
          </div>
        </motion.section>
      </div>

      {/* Identity section — strengthens entity signal for search engines */}
      <section aria-label="About Phenius Muthomi" className="border-t border-white/6 bg-[#0b0b0f]/40">
        <div className="mx-auto max-w-7xl px-6 py-12 md:px-10">
          <p className="font-mono text-[0.65rem] uppercase tracking-[0.28em] text-sky-400 mb-4">About</p>
          <h2 className="text-lg font-semibold tracking-[-0.03em] text-white mb-4">About Phenius Muthomi</h2>
          <p className="max-w-3xl text-sm leading-7 text-slate-400">
            Phenius Muthomi is a Senior Software Engineer and Systems Architect based in Nairobi, Kenya. He specialises
            in mobile platforms, backend services, distributed systems, fintech integrations, and real-time communication
            infrastructure. With experience across Android, iOS, React Native, Node.js, Java, Python, and cloud-hosted
            backend platforms, Phenius designs and builds production software ecosystems from mobile client to data store
            — helping startups ship reliable products and engineering teams scale their architecture with confidence.
          </p>
        </div>
      </section>

      <footer className="border-t border-white/6 bg-[#0b0b0f]/60 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-10 md:px-10 md:py-12">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <a href="#top" className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl border border-sky-400/30 bg-sky-400/10 font-mono text-sm font-semibold text-sky-200">
                PM
              </span>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-white">Phenius Muthomi</p>
                <p className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-slate-400">Systems Architect</p>
              </div>
            </a>

            <nav className="flex flex-wrap gap-x-6 gap-y-2">
              {navigation.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="font-mono text-[0.68rem] uppercase tracking-[0.22em] text-slate-400 transition duration-200 hover:text-slate-200"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className="h-px bg-white/6" />

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-slate-500">
              &copy; {new Date().getFullYear()} Phenius Muthomi. All rights reserved.
            </p>
            <div className="flex gap-4">
              <a href="https://github.com/Finie" className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-slate-500 transition duration-200 hover:text-slate-300">
                GitHub
              </a>
              <a href="https://www.linkedin.com/in/phenius-muthomi-558aa7142/" className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-slate-500 transition duration-200 hover:text-slate-300">
                LinkedIn
              </a>
              <a href="mailto:finiephenius@gmail.com" className="font-mono text-[0.65rem] uppercase tracking-[0.22em] text-slate-500 transition duration-200 hover:text-slate-300">
                Email
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
