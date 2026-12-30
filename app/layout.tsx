import type { Metadata } from "next";
import { site } from "@/data/site";
import "@/styles/style.css";
import "@/styles/mediaqueries.css";
import "@/styles/lego.css";
import "@/styles/decor.css";
import "@/styles/work.css";
import "@/styles/ventures.css";
import "@/styles/about.css";
import "@/styles/skills.css";
import "@/styles/contact.css";

const shareImage = {
  url: "/Assets/og-image.png",
  width: 1200,
  height: 630,
  alt: "Lego bricks reading: I imagine, I design and I build. Ebenezer Obi, software engineer and founder.",
};

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  alternates: { canonical: "/" },
  icons: { icon: "/Assets/ebze-head.png" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Ebenezer Obi",
    locale: "en_GB",
    title: site.title,
    description: site.description,
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: [shareImage],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Caveat:wght@500;600&family=Inter+Tight:wght@900&family=Roboto+Mono:ital,wght@0,100..700;1,100..700&display=swap"
          rel="stylesheet"
        />
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
