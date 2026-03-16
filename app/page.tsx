"use client";

import { motion } from "framer-motion";
import type { CSSProperties, ReactNode } from "react";

type TimelineEntry = {
  company: string;
  role: string;
  summary: string;
  focus: string[];
  callout: string;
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

type ProjectEntry = {
  name: string;
  description: string;
  problem: string;
  role: string;
  stack: string[];
  systemsAngle: string;
};

type ContactLink = {
  label: string;
  href?: string;
};

const EASING: [number, number, number, number] = [0.16, 1, 0.3, 1];
const VIEWPORT = { once: true, amount: 0.18 };

const navigation = [
  { label: "About", href: "#about" },
  { label: "Philosophy", href: "#philosophy" },
  { label: "Journey", href: "#journey" },
  { label: "Systems", href: "#systems" },
  { label: "Protocols", href: "#protocols" },
  { label: "Skills", href: "#skills" },
  { label: "Work", href: "#work" },
  { label: "Contact", href: "#contact" },
];

const heroHighlights = [
  "Senior Software Engineer",
  "Systems Architect",
  "Mobile + Backend Engineer",
];

const heroStats = [
  { label: "Primary Focus", value: "Connected systems", note: "platform communication, reliability, and architecture" },
  { label: "Delivery Range", value: "Mobile to cloud", note: "client apps, services, integrations, and infrastructure" },
  { label: "Working Style", value: "Systems-first", note: "protocol choices, contracts, and observability matter" },
];

const aboutPoints = [
  "Financial transactions",
  "Third-party integrations",
  "Mobile wallets",
  "Distributed services",
  "Real-time communication",
  "Backend infrastructure",
  "Service-to-service communication",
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
      "Worked on integration systems involving SGR bytecode, translating lower-level protocol data into RESTful interfaces consumable by third-party applications integrating with SGR services.",
    focus: [
      "Integration engineering",
      "Protocol translation",
      "Service interoperability",
      "Backend communication design",
      "External systems integration",
    ],
    callout: "Built bridges between specialized transport protocols and modern API-based platforms.",
  },
  {
    company: "Gladys Technologies",
    role: "Mobile Engineer",
    summary:
      "Worked on a mobile application and third-party APIs that helped power a fintech platform whose product maturity contributed to Gladys being licensed by the Central Bank of Kenya and later supporting wallet-driven payment experiences in Kenya.",
    focus: [
      "Fintech systems",
      "Mobile platforms",
      "API integrations",
      "Regulated software",
      "Payment experiences",
    ],
    callout: "Built product and integration layers in a regulated environment where reliability and compliance both mattered.",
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
  },
  {
    company: "NCBA",
    role: "Mobile Engineer / Lead",
    summary:
      "Led or heavily contributed to CarDuka mobile while also working on AuctionDuka, combining product engineering, architecture ownership, and close collaboration with backend and business systems.",
    focus: [
      "Mobile leadership",
      "Product engineering",
      "Architecture ownership",
      "Backend collaboration",
      "Business systems integration",
    ],
    callout: "Owned product-facing mobile architecture while coordinating with wider banking and marketplace systems.",
  },
];

const communicationCards = [
  {
    title: "Client-server communication",
    body: "Designing mobile and web clients that speak cleanly to backend services through well-shaped APIs and resilient networking behavior.",
  },
  {
    title: "Service-to-service contracts",
    body: "Defining internal interfaces that let services evolve independently without turning the platform into a tightly coupled chain.",
  },
  {
    title: "Synchronous and asynchronous flows",
    body: "Balancing request-response simplicity with events, workers, and queues where latency, isolation, or durability demand it.",
  },
  {
    title: "State propagation",
    body: "Using real-time channels, event-driven updates, and careful data ownership so distributed systems stay coherent under change.",
  },
];

const architectureDecisions = [
  "Contract design",
  "Payload structure",
  "Protocol choice",
  "Retries and idempotency",
  "Consistency and failure handling",
  "Scaling communication patterns over time",
];

const protocolCards: ProtocolCard[] = [
  {
    name: "REST",
    subtitle: "Resource-oriented APIs and broad compatibility",
    points: [
      "Resource-oriented interfaces",
      "Stateless communication",
      "HTTP semantics",
      "Third-party integrations",
      "Backend service interfaces",
    ],
  },
  {
    name: "GraphQL",
    subtitle: "Schema-driven APIs for modern client needs",
    points: [
      "Schema-driven contracts",
      "Flexible client querying",
      "Typed interfaces",
      "Reduced over-fetching and under-fetching",
      "Frontend/backend coordination",
    ],
  },
  {
    name: "WebSockets",
    subtitle: "Persistent bidirectional communication",
    points: [
      "Real-time updates",
      "Live dashboards",
      "Delivery tracking",
      "Notifications",
      "Presence-aware systems",
    ],
  },
  {
    name: "MQTT",
    subtitle: "Lightweight pub/sub for efficient communication",
    points: [
      "Lightweight messaging",
      "Pub/sub distribution",
      "Device and mobile-friendly delivery",
      "Real-time event fan-out",
      "Constrained network efficiency",
    ],
  },
  {
    name: "TCP / UDP",
    subtitle: "Transport fundamentals that shape system behavior",
    points: [
      "Reliability versus speed tradeoffs",
      "Connection-oriented versus connectionless delivery",
      "Latency and ordering implications",
      "Transport-aware architecture decisions",
      "Protocol behavior under load",
    ],
  },
  {
    name: "System Integration",
    subtitle: "Interoperability across heterogeneous systems",
    points: [
      "Translating between protocols",
      "External vendor integrations",
      "Internal service contracts",
      "Interoperability boundaries",
      "Communication as infrastructure",
    ],
  },
];

const skillGroups: SkillGroup[] = [
  {
    title: "Backend",
    items: ["Python", "Java", "Node.js", "Flask", "Spring Boot", "API design", "Microservices", "Distributed backend systems"],
  },
  {
    title: "Mobile",
    items: ["Android", "Kotlin", "Jetpack Compose", "iOS", "Swift", "SwiftUI", "React Native"],
  },
  {
    title: "Frontend",
    items: ["React", "TypeScript", "Modern UI architecture"],
  },
  {
    title: "Systems / Infrastructure",
    items: ["Docker", "Linux", "Service integration", "Real-time systems", "Observability-minded engineering"],
  },
  {
    title: "Communication / Networking",
    items: ["REST", "GraphQL", "WebSockets", "MQTT", "HTTP", "TCP", "UDP"],
  },
  {
    title: "Working Style",
    items: ["Architecture thinking", "Debugging", "System design", "AI-assisted iteration", "Rapid prototyping with production awareness"],
  },
];

const featuredWork: ProjectEntry[] = [
  {
    name: "Bebea",
    description: "Founder-led neighborhood commerce platform for delivery-oriented local services.",
    problem: "Connect customers and neighborhood vendors through a mobile and backend platform that can coordinate local commerce reliably.",
    role: "Founder, product architect, and systems builder from concept through implementation.",
    stack: ["React Native", "Backend services", "Real-time messaging", "Geospatial search", "Delivery workflows"],
    systemsAngle:
      "Strong proof of connected system design: mobile clients, backend orchestration, location-aware discovery, and real-time service coordination.",
  },
  {
    name: "MyCashi",
    description: "Digital payments and e-wallet style product serving local financial use cases in South Sudan.",
    problem: "Support transfers, wallet flows, and mobile financial tasks in an environment where reliability and usability must hold under uneven infrastructure.",
    role: "Android engineer focused on product delivery, reliability, and payment-oriented user flows.",
    stack: ["Android", "Kotlin", "Mobile payments", "Wallet flows", "Client networking"],
    systemsAngle:
      "A mobile financial platform where communication reliability, transaction confidence, and resilient client behavior are core product requirements.",
  },
  {
    name: "CarDuka",
    description: "NCBA-backed mobile product at the intersection of marketplace experiences and banking-adjacent workflows.",
    problem: "Deliver a product experience that coordinates users, mobile flows, and backend capabilities inside a larger financial ecosystem.",
    role: "Mobile engineer and architecture owner contributing to product direction and delivery.",
    stack: ["Mobile architecture", "Client networking", "Backend collaboration", "Banking integrations"],
    systemsAngle:
      "Product architecture had to coordinate mobile clients with backend and business systems without losing maintainability or delivery speed.",
  },
  {
    name: "AuctionDuka",
    description: "Marketplace-oriented product work inside NCBA's wider digital platform ecosystem.",
    problem: "Expand the platform into marketplace interactions while staying aligned with banking-grade reliability and broader organizational systems.",
    role: "Engineer contributing to product engineering and system-aware feature delivery.",
    stack: ["Mobile", "Marketplace flows", "System integration", "Product engineering"],
    systemsAngle:
      "Combined product-facing interfaces with the realities of service contracts, backend dependencies, and evolving platform boundaries.",
  },
];

const founderPoints = [
  "Design from first principles",
  "Own architecture decisions",
  "Move from concept to product",
  "Think beyond tickets into systems, operations, and business impact",
];

const aiPoints = [
  "Debugging complex issue chains across clients and services",
  "Reducing iteration time during implementation and refinement",
  "Using AI to explore architecture options before committing to a path",
  "Accelerating repetitive coding and scaffolding work",
  "Compressing feedback loops while keeping engineering judgment in control",
];

const contactLinks: ContactLink[] = [
  { label: "GitHub" },
  { label: "LinkedIn" },
  { label: "Email", href: "mailto:finiephenius@gmail.com" },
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

const architectureNodes = [
  { label: "Mobile App", x: 12, y: 18, radius: 1.55, delay: 0.15 },
  { label: "API Gateway", x: 36, y: 36, radius: 1.8, delay: 0.45 },
  { label: "GraphQL", x: 62, y: 16, radius: 1.55, delay: 0.75 },
  { label: "Payments", x: 76, y: 32, radius: 1.65, delay: 0.95 },
  { label: "Workers", x: 56, y: 62, radius: 1.55, delay: 1.1 },
  { label: "Realtime", x: 82, y: 52, radius: 1.55, delay: 0.35 },
  { label: "MQTT", x: 28, y: 78, radius: 1.45, delay: 0.65 },
  { label: "Database", x: 60, y: 84, radius: 1.5, delay: 0.85 },
];

const architectureEdges = [
  ["Mobile App", "API Gateway"],
  ["API Gateway", "GraphQL"],
  ["API Gateway", "Payments"],
  ["API Gateway", "Workers"],
  ["Workers", "Realtime"],
  ["Workers", "MQTT"],
  ["Workers", "Database"],
  ["Payments", "Realtime"],
] as const;

const runtimeLines = [
  "mobile-client --REST--> api-gateway : request accepted",
  "api-gateway --GraphQL--> aggregation layer : response composed",
  "payments-service --event--> worker queue : settlement job scheduled",
  "realtime-hub --WS--> mobile-client : state update pushed",
  "broker --MQTT--> subscribers : lightweight event distributed",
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

        <svg viewBox="0 0 100 100" className="relative h-[19rem] w-full sm:h-[22rem]">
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

          {architectureEdges.map(([from, to], index) => {
            const start = nodeMap.get(from);
            const end = nodeMap.get(to);

            if (!start || !end) {
              return null;
            }

            return (
              <motion.path
                key={`${from}-${to}`}
                d={`M${start.x},${start.y} L${end.x},${end.y}`}
                stroke="url(#networkGradient)"
                strokeLinecap="round"
                strokeWidth="0.42"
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
            if (!start || !end) return null;
            return (
              <motion.circle
                key={`pulse-${from}-${to}`}
                r="1.1"
                fill="#4ea5ff"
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

          {architectureNodes.map((node) => (
            <g key={node.label}>
              <motion.circle
                cx={node.x}
                cy={node.y}
                r={node.radius * 2.4}
                fill="rgba(78, 165, 255, 0.13)"
                style={{ transformOrigin: `${node.x}px ${node.y}px` }}
                animate={{ scale: [1, 1.65, 1], opacity: [0.16, 0.38, 0.16] }}
                transition={{ duration: 3.3, ease: "easeInOut", repeat: Infinity, delay: node.delay }}
              />
              <circle cx={node.x} cy={node.y} r={node.radius} fill="#d7e5ff" />
              <circle cx={node.x} cy={node.y} r={node.radius * 0.64} fill="#4ea5ff" />
              <text
                x={node.x + 2.8}
                y={node.y - 2.4}
                fill="#d0dcf7"
                fontSize="2.9"
                fontFamily="var(--font-ibm-plex-mono)"
              >
                {node.label}
              </text>
            </g>
          ))}
        </svg>

        <div className="relative z-10 mt-3 flex flex-wrap gap-3">
          {["REST", "GraphQL", "WS", "MQTT", "TCP", "UDP"].map((protocol) => (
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
            <span className="mr-3 text-sky-300">[{`0${index + 1}`}]</span>
            {line}
          </motion.div>
        ))}
      </div>
    </SurfacePanel>
  );
}

export default function Home() {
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
              FS
            </span>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-white">Cipher Sage</p>
              <p className="font-mono text-[0.68rem] uppercase tracking-[0.24em] text-slate-400">Systems Architect</p>
            </div>
          </a>

          <nav className="hidden items-center gap-6 xl:flex">
            {navigation.map((item) => (
              <a key={item.label} href={item.href} className="nav-link">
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
            <div className="flex flex-wrap gap-3">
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
              <p className="font-mono text-sm uppercase tracking-[0.32em] text-sky-300">
                Senior Software Engineer &amp; Systems Architect
              </p>
              <h1 className="max-w-4xl text-[clamp(2.7rem,5.2vw,4.9rem)] font-semibold leading-[0.95] tracking-[-0.06em] text-white">
                Senior Software Engineer &amp; Systems Architect
              </h1>
              <p className="max-w-3xl text-xl leading-9 text-slate-300 md:text-2xl">
                I design and build scalable platforms, connected services, mobile applications, and real-time systems
                across backend, cloud, and the internet.
              </p>
              <div className="max-w-3xl space-y-5 text-base leading-8 text-slate-400 md:text-lg">
                <p>
                  Hi, I&apos;m Cipher Sage - a Computer Science graduate and software engineer with experience building fintech
                  systems, mobile banking apps, integration platforms, digital payment systems, and distributed backend
                  infrastructure.
                </p>
                <p>
                  My work sits at the intersection of software engineering, systems architecture, networking, and
                  platform design. I build systems that allow applications, services, and devices to communicate
                  reliably through REST, GraphQL, WebSockets, MQTT, and other network protocols.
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
              copy="I am a senior engineer with a background in Computer Science and a career spanning integration engineering, Android engineering, iOS engineering, fintech platforms, startup systems, and mobile product delivery. The throughline is connected software: systems that exchange data with partners, internal services, mobile clients, and event-driven infrastructure."
            />
          </motion.div>

          <div className="grid gap-6 xl:grid-cols-[1fr_0.9fr]">
            <motion.div variants={{ hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASING } } }}>
              <SurfacePanel className="h-full p-7">
                <p className="text-lg leading-8 text-slate-300">
                  I have built applications that handle financial transactions, third-party integrations, mobile
                  wallets, distributed services, real-time communication, backend infrastructure, and service-to-service
                  communication. I do not think about products as isolated screens or isolated endpoints. I think about
                  how the whole system behaves when multiple clients, APIs, services, and external dependencies interact.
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
            {philosophyPoints.map((item) => (
              <motion.div
                key={item.title}
                variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASING } } }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25, ease: EASING }}
              >
                <SurfacePanel className="h-full p-6">
                  <h3 className="text-xl font-semibold tracking-[-0.03em] text-white">{item.title}</h3>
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
              copy="Across transport integrations, regulated fintech, mobile banking, and startup platform design, the common pattern has been software that must communicate clearly with other software, services, and operational environments."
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
                        <p className="font-mono text-xs uppercase tracking-[0.28em] text-sky-300">{entry.company}</p>
                        <h3 className="mt-3 text-2xl font-semibold tracking-[-0.04em] text-white">{entry.role}</h3>
                        <p className="mt-4 text-base leading-8 text-slate-300">{entry.summary}</p>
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
              copy="I design systems where communication is a first-class architectural concern. Some problems need the simplicity and compatibility of REST. Others benefit from GraphQL's flexible query model. Real-time experiences may rely on WebSockets or MQTT, while service boundaries may use synchronous APIs, asynchronous events, or background workers depending on latency, reliability, and failure behavior."
            />
          </motion.div>

          <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
            <motion.div variants={{ hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASING } } }}>
              <SurfacePanel className="h-full p-7">
                <p className="text-lg leading-8 text-slate-300">
                  I work with REST APIs, GraphQL APIs, WebSockets, MQTT, background workers, event-driven messaging,
                  real-time updates, and protocol-aware integrations. I care about how mobile apps communicate with
                  backend services, how backends communicate with third-party services, how microservices communicate
                  with each other, and how communication flows stay observable and reliable over time.
                </p>

                <div className="mt-8 rounded-[24px] border border-white/8 bg-black/25 p-5 font-mono text-xs leading-7 text-slate-300">
                  <p className="text-sky-300">mobile-client {"->"} gateway {"->"} internal services {"->"} workers {"->"} realtime channels</p>
                  <p className="mt-3">request-response and event-driven models both matter. The decision depends on system behavior, not preference.</p>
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
            {skillGroups.map((group) => (
              <motion.div
                key={group.title}
                variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASING } } }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25, ease: EASING }}
              >
                <SurfacePanel className="h-full p-6">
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
              copy="The strongest signal in my work is not just what was shipped, but how each product had to coordinate communication across users, clients, services, and external systems."
            />
          </motion.div>

          <div className="grid gap-5 xl:grid-cols-2">
            {featuredWork.map((project) => (
              <motion.article
                key={project.name}
                variants={{ hidden: { opacity: 0, y: 18 }, visible: { opacity: 1, y: 0, transition: { duration: 0.68, ease: EASING } } }}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.25, ease: EASING }}
              >
                <SurfacePanel className="h-full p-7">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-mono text-[0.68rem] uppercase tracking-[0.28em] text-sky-300">Featured project</p>
                      <h3 className="mt-3 text-3xl font-semibold tracking-[-0.05em] text-white">{project.name}</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {["REST", "GraphQL", "WS", "MQTT"].map((tag) => (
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
                      <span className="text-slate-500">Systems angle:</span> {project.systemsAngle}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    {project.stack.map((item) => (
                      <span key={item} className="tech-chip">
                        {item}
                      </span>
                    ))}
                  </div>
                </SurfacePanel>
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
                  architecture ownership, communication design, and execution discipline across mobile clients, backend
                  workflows, and delivery-oriented platform behavior.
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
          <SurfacePanel className="overflow-hidden p-8 md:p-10">
            <div className="grid gap-10 xl:grid-cols-[1fr_auto] xl:items-end">
              <motion.div variants={{ hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASING } } }} className="max-w-3xl">
                <span className="eyebrow">Contact</span>
                <h2 className="mt-4 text-[clamp(2.3rem,5vw,4.3rem)] font-semibold leading-[0.97] tracking-[-0.06em] text-white">
                  Interested in building reliable platforms, modern applications, or connected systems? Let&apos;s talk.
                </h2>
              </motion.div>

              <motion.div
                variants={{ hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASING } } }}
                className="flex flex-col gap-4 sm:flex-row"
              >
                {contactLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href ?? "#"}
                    onClick={
                      link.href
                        ? undefined
                        : (event) => {
                            event.preventDefault();
                          }
                    }
                    className={link.href ? "button-primary min-w-[10rem]" : "button-secondary min-w-[10rem] opacity-80"}
                  >
                    {link.label}
                  </a>
                ))}
              </motion.div>
            </div>
          </SurfacePanel>
        </motion.section>
      </div>
    </main>
  );
}
