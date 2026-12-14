import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { site } from "@/content/site";
import { defaultLang, t } from "@/lib/i18n";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: t.siteTitle[defaultLang],
  description: t.siteDescription[defaultLang],
  authors: [{ name: site.person, url: site.portfolio }],
  creator: site.person,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: t.siteTitle[defaultLang],
    description: t.siteDescription[defaultLang],
    url: site.url,
  },
  twitter: {
    card: "summary_large_image",
    title: t.siteTitle[defaultLang],
    description: t.siteDescription[defaultLang],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={defaultLang}>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
