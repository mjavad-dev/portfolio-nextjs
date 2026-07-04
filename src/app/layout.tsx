import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Playfair_Display } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { person, site } from "@/content/resume";

const mono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
  weight: ["300", "400", "500", "600"],
});

const display = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(`https://${site.domain}`),
  title: {
    default: `${person.fullName} — ${person.descriptor}`,
    template: `%s · ${person.fullName}`,
  },
  description: `${person.fullName}, ${person.descriptor} based in ${person.currentLocation}. ${person.tagline.join(" ")}`,
  authors: [{ name: person.fullName }],
  creator: person.fullName,
  keywords: [
    person.fullName,
    "web developer",
    "product management",
    "bug bounty",
    "front-end",
    "Tehran",
    "freelance web designer",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `https://${site.domain}`,
    siteName: site.domain,
    title: `${person.fullName} — ${person.descriptor}`,
    description: person.tagline.join(" "),
  },
  twitter: {
    card: "summary_large_image",
    title: `${person.fullName} — ${person.descriptor}`,
    description: person.tagline.join(" "),
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${mono.variable} ${display.variable}`}
    >
      <body className="min-h-screen">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
