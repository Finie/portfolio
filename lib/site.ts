const normalizeSiteUrl = (value?: string) => {
  if (!value) {
    return "http://localhost:3000";
  }

  return value.startsWith("http://") || value.startsWith("https://") ? value : `https://${value}`;
};

const resolvedSiteUrl = normalizeSiteUrl(
  process.env.NEXT_PUBLIC_SITE_URL ?? process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL,
);

export const siteConfig = {
  name: "Phenius Muthomi",
  title: "Phenius Muthomi — Senior Software Engineer & Systems Architect",
  description:
    "Portfolio of Phenius Muthomi, a Senior Software Engineer and Systems Architect in Nairobi specializing in mobile platforms, backend services, distributed systems, APIs, and real-time communication.",
  image: "https://pheniusmuthomi.com/profile.jpg",
  longDescription:
    "Phenius Muthomi designs production software ecosystems where mobile clients and web clients communicate through an API Gateway into Application Services, with durable state in PostgreSQL, hot state in Redis, async processing through worker queues and background workers, and reliable external integrations and real-time updates.",
  url: resolvedSiteUrl,
  email: "finiephenius@gmail.com",
  phone: "+254715438186",
  jobTitle: "Senior Software Engineer and Systems Architect",
  locale: "en_US",
  sameAs: ["https://github.com/Finie", "https://www.linkedin.com/in/phenius-muthomi-558aa7142/"],
  keywords: [
    "Phenius Muthomi",
    "Senior Software Engineer",
    "Systems Architect",
    "Mobile Engineer",
    "Backend Engineer",
    "Fintech Engineer",
    "Distributed Systems",
    "Real-time Systems",
    "API Gateway",
    "Application Services",
    "PostgreSQL",
    "Redis",
    "System Integration",
  ],
  knowsAbout: [
    "React Native",
    "Android",
    "Kotlin",
    "iOS",
    "Swift",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Python",
    "Java",
    "REST APIs",
    "GraphQL BFFs",
    "WebSockets",
    "MQTT",
    "PostgreSQL",
    "Redis",
    "Background workers",
    "Distributed systems",
    "System integration",
    "Mobile banking",
    "Fintech platforms",
    "Systems architecture",
  ],
};
