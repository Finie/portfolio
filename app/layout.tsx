import type { Metadata } from "next";
import { IBM_Plex_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Cipher Sage | Senior Software Engineer & Systems Architect",
  description:
    "Portfolio of Cipher Sage, a Senior Software Engineer and Systems Architect building connected software systems across mobile, backend, APIs, distributed communication, and real-time platforms.",
  authors: [{ name: "Cipher Sage" }],
  keywords: [
    "Senior Software Engineer",
    "Software Architect",
    "Systems Architect",
    "Backend Engineer",
    "Distributed Systems Engineer",
    "Mobile Systems Engineer",
    "Fintech Engineer",
    "Real-Time Systems",
    "GraphQL",
    "REST APIs",
    "WebSockets",
    "MQTT",
  ],
  openGraph: {
    title: "Cipher Sage | Senior Software Engineer & Systems Architect",
    description:
      "Designing and building scalable platforms, connected services, mobile applications, and real-time systems across backend, cloud, and the internet.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cipher Sage | Senior Software Engineer & Systems Architect",
    description:
      "Designing and building scalable platforms, connected services, mobile applications, and real-time systems across backend, cloud, and the internet.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${spaceGrotesk.variable} ${ibmPlexMono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
