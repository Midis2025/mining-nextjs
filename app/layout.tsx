import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import Header from "@/components/layouts/Header";
import Footer from "@/components/layouts/Footer";
import Ticker from "@/components/CryptoTicker";
import NewsletterSubscribe from "@/components/NewsletterSubscribe";
import NewsletterPopup from "@/components/features/NewsletterPopup";
import NewsTicker from "@/components/features/NewsTicker";
import TrustedBrands from "@/components/features/TrustedBrands";
import { getNewsArticles } from "@/services/api/news";
import { Toaster } from "sonner";
import JsonLd from "@/components/ui/JsonLd";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { GoogleAnalytics } from "@next/third-parties/google";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Mining Discovery",
    template: "%s | Mining Discovery",
  },
  description:
    "Mining Discovery is a modern editorial homepage covering business, politics, tech, and world news.",
  applicationName: "Mining Discovery",
  openGraph: {
    title: "Mining Discovery",
    description: "A modern editorial homepage covering business, politics, tech, and world news.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mining Discovery",
    description: "A modern editorial homepage covering business, politics, tech, and world news.",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Mining Discovery",
    url: "https://miningdiscovery.com",
    logo: "https://miningdiscovery.com/logo-md.webp",
    sameAs: [
      "https://twitter.com/miningdiscovery",
      "https://linkedin.com/company/miningdiscovery",
    ],
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Mining Discovery",
    url: "https://miningdiscovery.com",
    potentialAction: {
      "@type": "SearchAction",
      target: "https://miningdiscovery.com/news?q={search_term_string}",
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <html
      lang="en"
      className={`${manrope.variable} h-full antialiased`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body className="bg-background text-foreground font-sans overflow-x-clip">
        <JsonLd data={orgJsonLd} />
        <JsonLd data={websiteJsonLd} />
        <div className="flex min-h-screen w-full flex-col">
          <Header />
          <Ticker />
          <NewsTicker articles={await getNewsArticles(10)} />
          <div className="flex-1">{children}</div>
          <TrustedBrands />
          <NewsletterSubscribe />
          <Footer />
        </div>
        <Toaster position="bottom-right" richColors closeButton />
        <NewsletterPopup />
        <Analytics />
        <SpeedInsights />
        <GoogleAnalytics gaId="G-0PYR9NWWL0" />
      </body>
    </html>
  );
}
