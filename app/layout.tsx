import type { Metadata } from "next";
import localFont from "next/font/local";
import { basePath, siteOrigin } from "../site.mjs";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/geist-latin.woff2",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/geist-mono-latin.woff2",
  variable: "--font-geist-mono",
  weight: "100 900",
});

const icon = `${basePath}/favicon.svg`;
const preview = `${basePath}/og.png`;

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL ?? siteOrigin),
  title: "JUMBLEQ Configurator",
  description: "Configure routing, controls, and channel-fader response for JUMBLEQ.",
  icons: { icon, shortcut: icon },
  openGraph: {
    title: "JUMBLEQ Configurator",
    description: "Shape routing, controls, and channel-fader response from any supported device.",
    images: [{ url: preview, width: 1732, height: 909, alt: "JUMBLEQ Configurator" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "JUMBLEQ Configurator",
    description: "Shape routing, controls, and channel-fader response from any supported device.",
    images: [preview],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${geistSans.variable} ${geistMono.variable}`}>{children}</body></html>;
}
