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
    "Portfolio of Phenius Muthomi, a Senior Software Engineer and Systems Architect in Nairobi building scalable systems across backend, web, and mobile platforms.",
  image: "https://pheniusmuthomi.com/profile.jpg",
  longDescription:
    "Phenius Muthomi designs and builds scalable, secure, and high-performance software systems across backend, web, and mobile platforms, with experience spanning fintech, marketplaces, distributed services, real-time communication, APIs, data systems, and production infrastructure.",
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
    "Backend Engineer",
    "Web Engineer",
    "Software Developer",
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
    "Backend engineering",
    "Web engineering",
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
