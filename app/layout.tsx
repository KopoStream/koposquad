import type { Metadata } from "next";
import "./globals.css";
import CookieConsent from "../components/CookieConsent";

export const metadata: Metadata = {
  metadataBase: new URL("https://koposquad.vercel.app"),

  title: {
    default: "KOPOSQUAD | Suomen kasvava striimaajatiimi",
    template: "%s | KOPOSQUAD",
  },

  description:
    "KOPOSQUAD on suomalainen striimaaja- ja sisällöntuottajayhteisö. Tutustu tiimin jäseniin, katso kuka on livenä ja hae mukaan yhteisöön.",

  keywords: [
    "KOPOSQUAD",
    "KopoSquad",
    "suomalaiset striimaajat",
    "striimaajatiimi",
    "Twitch Suomi",
    "Twitch-tiimi",
    "sisällöntuottajat",
    "striimaajayhteisö",
    "suomalainen Twitch-yhteisö",
    "KopoStream",
  ],

  authors: [
    {
      name: "KOPOSQUAD",
    },
  ],

  creator: "KOPOSQUAD",
  publisher: "KOPOSQUAD",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "KOPOSQUAD | Suomen kasvava striimaajatiimi",
    description:
      "Tutustu KOPOSQUADin striimaajiin ja sisällöntuottajiin, katso kuka on livenä ja hae mukaan yhteisöön.",
    url: "/",
    siteName: "KOPOSQUAD",
    images: [
      {
        url: "/images/publicog-image.png",
        width: 1200,
        height: 630,
        alt: "KOPOSQUAD – Suomen kasvava striimaajatiimi",
      },
    ],
    locale: "fi_FI",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "KOPOSQUAD | Suomen kasvava striimaajatiimi",
    description:
      "Tutustu KOPOSQUADin striimaajiin ja sisällöntuottajiin, katso kuka on livenä ja hae mukaan yhteisöön.",
    images: ["/images/publicog-image.png"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  verification: {
    google: "7KJbKnOqmo4lHjSyuaErpxESJjJDT-D9iHLizhszdQ4",
  },

icons: {
  icon: "/icon.png",
},
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const maintenanceMode =
    process.env.MAINTENANCE_MODE === "true" &&
    process.env.NODE_ENV === "production";

  return (
    <html lang="fi">
      <body className="bg-black text-white">
        {maintenanceMode ? (
          <main className="flex min-h-screen flex-col items-center justify-center bg-[#09070e] px-6 text-center">
            <h1 className="text-4xl font-black tracking-widest text-purple-400 md:text-6xl">
              KOPOSQUAD
            </h1>

            <div className="my-8 h-[2px] w-20 bg-purple-500" />

            <h2 className="text-2xl font-bold md:text-3xl">
              Sivustoa uudistetaan
            </h2>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400 md:text-lg">
              KOPOSQUADin verkkosivustoa uudistetaan
              parhaillaan. Palaamme pian entistä
              parempana.
            </p>

            <p className="mt-4 text-zinc-400">
              Kiitos kärsivällisyydestä!
            </p>

            <p className="mt-16 text-xs tracking-widest text-zinc-500">
              © 2026 KOPOSQUAD
            </p>
          </main>
        ) : (
          <>
            {children}
            <CookieConsent />
          </>
        )}
      </body>
    </html>
  );
}