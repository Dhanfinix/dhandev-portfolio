import type { Metadata } from "next";
import { IBM_Plex_Mono, Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://dhandev.tech"
  ),
  title: {
    default: "Muhammad Ramdhan (dhandev) | AI-Assisted Software Engineer",
    template: "%s | dhandev",
  },
  description:
    "Portfolio of Muhammad Ramdhan (dhandev). Software engineer shipping Android, macOS, and web products with AI-assisted development workflows.",
  openGraph: {
    title: "Muhammad Ramdhan (dhandev) | AI-Assisted Software Engineer",
    description:
      "Software engineer building Android, macOS, and web products with AI-assisted development workflows.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} ${ibmPlexMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-surface text-on-surface font-body selection:bg-accent-tint selection:text-accent">
        {children}
      </body>
    </html>
  );
}
