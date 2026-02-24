import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import "./globals.css";

/* ─── Fonts ─── */

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

/* ─── Metadata ─── */

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://hedgestone.com";

export const metadata: Metadata = {
  title: {
    default: "Hedgestone Business Advisors | Private Business Advisory",
    template: "%s | Hedgestone Business Advisors",
  },
  description:
    "Hedgestone Business Advisors provides confidential business brokerage, valuations, exit planning, acquisition advisory, and growth strategy for business owners and operators. 51+ years combined experience.",
  metadataBase: new URL(siteUrl),
  keywords: [
    "business broker",
    "business valuation",
    "sell my business",
    "buy a business",
    "exit planning",
    "business advisory",
    "M&A advisor",
    "growth strategy",
    "business acquisition",
    "confidential business sale",
  ],
  authors: [{ name: "Hedgestone Business Advisors" }],
  creator: "Hedgestone Business Advisors",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Hedgestone Business Advisors",
    title: "Hedgestone Business Advisors | Private Business Advisory",
    description:
      "Confidential business brokerage, valuations, exit planning, and growth advisory. 51+ years combined entrepreneurial experience.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Hedgestone Business Advisors",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hedgestone Business Advisors | Private Business Advisory",
    description:
      "Confidential business brokerage, valuations, exit planning, and growth advisory.",
    images: ["/og-image.png"],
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
  icons: {
    icon: "/favicon.ico",
  },
};

/* ─── Root Layout ─── */

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${playfair.variable} antialiased`}
      >
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
