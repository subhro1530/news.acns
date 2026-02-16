import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://news.acns.me",
  ),
  title: {
    default: "ACNS News — AI-Powered Global News Intelligence",
    template: "%s | ACNS News",
  },
  description:
    "Real-time cybersecurity, technology, AI, and world news summarized instantly by artificial intelligence. Stay ahead with ACNS News.",
  keywords: [
    "cybersecurity news",
    "AI news",
    "technology news",
    "world news",
    "ACNS",
    "artificial intelligence",
    "tech news",
    "hacking news",
    "infosec",
    "science news",
  ],
  authors: [{ name: "ACNS", url: "https://acns.me" }],
  creator: "ACNS",
  publisher: "ACNS News",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://news.acns.me",
    siteName: "ACNS News",
    title: "ACNS News — AI-Powered Global News Intelligence",
    description:
      "Real-time cybersecurity, technology, AI, and world news summarized instantly.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "ACNS News",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ACNS News — AI-Powered Global News Intelligence",
    description:
      "Real-time cybersecurity, technology, AI, and world news summarized instantly.",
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
  alternates: {
    canonical: "https://news.acns.me",
  },
};

export default function RootLayout({ children }) {
  const adsenseId = process.env.NEXT_PUBLIC_ADSENSE_ID;
  return (
    <html lang="en">
      <head>
        {adsenseId && (
          <script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseId}`}
            crossOrigin="anonymous"
          />
        )}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "NewsMediaOrganization",
              name: "ACNS News",
              url: "https://news.acns.me",
              logo: "https://news.acns.me/acns-full.png",
              sameAs: ["https://acns.me"],
              description:
                "AI-Powered Global News Intelligence — cybersecurity, technology, AI, and world news.",
            }),
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar />
        <main className="min-h-screen pt-16">{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
