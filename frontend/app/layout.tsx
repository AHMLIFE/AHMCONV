import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SchemaMarkup from "../components/seo/SchemaMarkup";
import { generateOrganizationSchema, generateWebsiteSchema, SITE_URL } from "../lib/seo/utils";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  // 🔥 GOOGLE VERIFICATION ADDED
  verification: {
    google: "3I_bocr_dnrCgLT0lZMivgRqGDYVq3jcpF-7mI6SKmQ",
  },

  title: {
    default: "AHMCONV - Fast & Free Online Media Converter",
    template: "%s | AHMCONV"
  },
  description: "Convert YouTube videos to MP3 and MP4 instantly. Fast, clean, and no limits. Enjoy high-quality media conversion online for free.",
  keywords: ["youtube to mp3", "youtube to mp4", "video converter", "download youtube video", "online converter"],
  authors: [{ name: "AHMCONV Team" }],
  creator: "AHMCONV",
  publisher: "AHMCONV",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    title: "AHMCONV - Fast & Free Online Media Converter",
    description: "Convert YouTube videos to MP3 and MP4 instantly. Fast, clean, and no limits.",
    siteName: "AHMCONV",
    images: [{
      url: "/logo.png",
      width: 1200,
      height: 630,
      alt: "AHMCONV Preview Image"
    }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AHMCONV - Fast & Free Online Media Converter",
    description: "Convert YouTube videos to MP3 and MP4 instantly. Fast, clean, and no limits.",
    images: ["/logo.png"],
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const schemas = [generateOrganizationSchema(), generateWebsiteSchema()];

  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-black text-white min-h-screen flex flex-col antialiased selection:bg-purple-500 selection:text-white`}>
        <SchemaMarkup schemas={schemas} />
        <Navbar />
        <main className="flex-grow relative overflow-hidden">
          {/* Animated Background Gradients */}
          <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-purple-600/30 blur-[120px] rounded-full pointer-events-none" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-cyan-600/20 blur-[120px] rounded-full pointer-events-none" />
          <div className="relative z-10">
            {children}
          </div>
        </main>
        <Footer />
      </body>
    </html>
  );
}