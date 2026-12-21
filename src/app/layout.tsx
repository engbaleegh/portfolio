import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Arabic, Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { themeScript } from "@/components/ui/ThemeToggle";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });
const arabic = IBM_Plex_Sans_Arabic({ subsets: ["arabic"], weight: ["400", "500", "600", "700"], variable: "--font-arabic" });

const title = "Baleegh Al-Soriehy — Full Stack Developer (Next.js, TypeScript, Prisma)";
const description =
  "Full Stack Developer in Saudi Arabia building fast, SEO-friendly web apps with Next.js, React, TypeScript, Prisma and PostgreSQL. E-commerce, admin dashboards, auth and payments.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s · Baleegh Al-Soriehy" },
  description,
  keywords: ["Full Stack Developer", "Next.js", "React", "TypeScript", "Prisma", "PostgreSQL", "Saudi Arabia", "مطور ويب", "مطور Full Stack"],
  authors: [{ name: "Baleegh Al-Soriehy", url: "https://www.linkedin.com/in/engbaleegh" }],
  creator: "Baleegh Al-Soriehy",
  openGraph: { type: "website", url: "/", title, description, siteName: "Baleegh Al-Soriehy", locale: "en_US", alternateLocale: ["ar_SA"] },
  twitter: { card: "summary_large_image", title, description },
  alternates: { canonical: "/" },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = { themeColor: "#06060b", colorScheme: "dark light" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" dir="ltr" className={`${inter.variable} ${space.variable} ${mono.variable} ${arabic.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="noise min-h-svh overflow-x-hidden transition-colors duration-500">{children}</body>
    </html>
  );
}
