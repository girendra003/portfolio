import type { Metadata, Viewport } from "next";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/space-grotesk";
import "./globals.css";
import { MotionRuntime } from "@/components/layout/MotionRuntime";
const configuredOrigin = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const siteOrigin = configuredOrigin ? new URL(configuredOrigin) : undefined;
if (
  siteOrigin &&
  (siteOrigin.protocol !== "https:" ||
    siteOrigin.pathname !== "/" ||
    !!siteOrigin.search ||
    !!siteOrigin.hash ||
    !!siteOrigin.username ||
    !!siteOrigin.password ||
    ["localhost", "127.0.0.1", "[::1]"].includes(siteOrigin.hostname))
) {
  throw new Error(
    "NEXT_PUBLIC_SITE_URL must be a public HTTPS origin with no path, query, fragment or credentials.",
  );
}
const socialImage = siteOrigin
  ? new URL("/og.png", siteOrigin).href
  : undefined;
export const metadata: Metadata = {
  ...(siteOrigin
    ? { metadataBase: siteOrigin, alternates: { canonical: siteOrigin.href } }
    : {}),
  title: "Girendra Sinsinwar — Backend Engineer",
  description:
    "Go backend engineer building scalable financial systems, event-driven architectures and reliable infrastructure. Explore the work of Girendra Sinsinwar.",
  icons: { icon: "/icon.svg" },
  openGraph: {
    title: "Girendra Sinsinwar — Backend Engineer",
    description:
      "Building systems that scale. Engineering reliability into every layer.",
    type: "website",
    ...(siteOrigin ? { url: siteOrigin.href } : {}),
    images: socialImage
      ? [
          {
            url: socialImage,
            width: 1200,
            height: 630,
            alt: "Girendra Sinsinwar — Backend Engineer",
          },
        ]
      : [],
  },
  twitter: {
    card: socialImage ? "summary_large_image" : "summary",
    title: "Girendra Sinsinwar — Backend Engineer",
    images: socialImage ? [socialImage] : [],
  },
  robots: { index: true, follow: true },
};
export const viewport: Viewport = { themeColor: "#0b0d0a" };
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
        <MotionRuntime />
      </body>
    </html>
  );
}
