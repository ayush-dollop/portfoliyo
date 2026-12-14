import type { Metadata, Viewport } from "next";
import {
  Instrument_Serif,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { resumeData } from "@/data/resume";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { Preloader } from "@/components/ui/Preloader";

const SITE_URL = "https://ayush-maali-portfolio.vercel.app";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${resumeData.personal.name} — ${resumeData.personal.role}`,
    template: `%s | ${resumeData.personal.name}`,
  },
  description: resumeData.personal.summary,
  keywords: [
    "Ayush Maali",
    "Full Stack Developer",
    "MERN Stack Developer",
    "React.js Developer",
    "Next.js Developer",
    "Node.js",
    "Express.js",
    "MongoDB",
    "MySQL",
    "Redis",
    "BullMQ",
    "Socket.IO",
    "Indore",
    "Software Developer Portfolio",
  ],
  authors: [{ name: resumeData.personal.name, url: SITE_URL }],
  creator: resumeData.personal.name,
  publisher: resumeData.personal.name,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: `${resumeData.personal.name} — ${resumeData.personal.role}`,
    description: resumeData.personal.tagline,
    url: SITE_URL,
    siteName: `${resumeData.personal.name} Portfolio`,
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${resumeData.personal.name} — ${resumeData.personal.role}`,
    description: resumeData.personal.tagline,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#090a0c" },
    { media: "(prefers-color-scheme: light)", color: "#f6f4ef" },
  ],
};

const THEME_INIT_SCRIPT = `
(function () {
  try {
    var raw = window.localStorage.getItem("resume-theme");
    var t = raw === "light" || raw === "paper" ? "paper"
      : raw === "cobalt" ? "cobalt"
      : raw === "amber" ? "amber"
      : "carbon";
    document.documentElement.setAttribute("data-theme", t);
  } catch (e) {}
})();
`;

const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: resumeData.personal.name,
  jobTitle: resumeData.personal.role,
  description: resumeData.personal.summary,
  url: SITE_URL,
  email: `mailto:${resumeData.personal.email}`,
  telephone: resumeData.personal.phone,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Indore",
    addressRegion: "MP",
    addressCountry: "IN",
  },
  sameAs: [
    resumeData.personal.links.github,
    resumeData.personal.links.linkedin,
  ],
  knowsAbout: resumeData.skillCategories.flatMap((cat) =>
    cat.items.map((item) => item.name)
  ),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${instrument.variable} ${jetbrains.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
        />
      </head>
      <body
        className="min-h-screen antialiased selection:bg-accent selection:text-accent-foreground"
        suppressHydrationWarning
      >
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-accent-foreground"
        >
          Skip to main content
        </a>
        <MotionProvider>
          <Preloader />
          {children}
        </MotionProvider>
      </body>
    </html>
  );
}
