import type { Metadata, Viewport } from "next";
import { Inter_Tight, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter-tight",
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains",
});

const description =
  "Freelance .NET & full-stack developer. Web applications, REST APIs, dashboards, and real-time systems built with ASP.NET Core, Angular, and PostgreSQL — with production discipline from running live fleet-tracking platforms.";

export const metadata: Metadata = {
  metadataBase: new URL("https://shubham-builds-eight.vercel.app"),
  title: "Shubham Modh — Freelance .NET Developer",
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title: "Shubham Modh — Freelance .NET Developer",
    description,
    type: "website",
    url: "/",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shubham Modh — Freelance .NET Developer",
    description,
  },
  icons: [
    {
      rel: "icon",
      url: "data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>⚡</text></svg>",
    },
  ],
};

export const viewport: Viewport = {
  themeColor: "#f6f5fb",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Shubham Modh — Freelance .NET & Full-Stack Developer",
  url: "https://shubham-builds-eight.vercel.app",
  email: "mailto:modhshubham3@gmail.com",
  telephone: "+91 81280 27890",
  areaServed: "Worldwide",
  address: { "@type": "PostalAddress", addressLocality: "Ahmedabad", addressRegion: "Gujarat", addressCountry: "IN" },
  founder: {
    "@type": "Person",
    name: "Shubham Modh",
    jobTitle: "Full-Stack .NET Developer",
    sameAs: ["https://github.com/modhshubham3", "https://shubham-modh.vercel.app"],
  },
  knowsAbout: ["ASP.NET Core", "Angular", "Next.js", "PostgreSQL", "REST APIs", "Real-time dashboards", "GPS and fleet tracking"],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${interTight.variable} ${instrument.variable} ${jetbrains.variable}`}
    >
      <body className="bg-bg font-sans text-[17px] leading-[1.6] text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
