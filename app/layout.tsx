import type { Metadata } from "next";
import { Albert_Sans } from "next/font/google";
import "./globals.css";
import { defaultMetadata, generateStructuredData } from "@/lib/seo";
import { generateFAQSchema } from "@/lib/faq-schema";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const albert = Albert_Sans({ subsets: ["latin"], display: "swap", variable: "--font-albert" });

export const metadata: Metadata = defaultMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const structuredData = generateStructuredData();
  const faqSchema = generateFAQSchema();

  return (
    <html lang="en" className={albert.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData.organization) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData.service) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      </head>
      <body className="antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
