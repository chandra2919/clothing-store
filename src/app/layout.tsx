import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import CustomCursor      from "@/components/ui/CustomCursor";
import ScrollProgressBar from "@/components/ui/ScrollProgressBar";
import Header            from "@/components/layout/Header";
import Footer            from "@/components/layout/Footer";
import { CartProvider }  from "@/context/CartContext";

const cormorant = Cormorant_Garamond({
  subsets:  ["latin"],
  weight:   ["300", "400", "500", "600", "700"],
  style:    ["normal", "italic"],
  variable: "--font-cormorant",
  display:  "swap",
});

const inter = Inter({
  subsets:  ["latin"],
  variable: "--font-inter",
  display:  "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kalaashe.com"),
  title: {
    default:  "Kalaashe — Luxury Streetwear",
    template: "%s | Kalaashe",
  },
  description:
    "An independent luxury streetwear label built on considered craft, elevated silhouettes, and the quiet power of restraint.",
  keywords: ["luxury streetwear", "premium fashion", "Kalaashe", "editorial fashion", "designer streetwear"],
  openGraph: {
    type:        "website",
    locale:      "en_US",
    url:         "https://kalaashe.com",
    siteName:    "Kalaashe",
    title:       "Kalaashe — Luxury Streetwear",
    description: "For those who wear silence louder than noise.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Kalaashe" }],
  },
  twitter: {
    card:        "summary_large_image",
    title:       "Kalaashe — Luxury Streetwear",
    description: "For those who wear silence louder than noise.",
    creator:     "@kalaashe",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width:        "device-width",
  initialScale: 1,
  themeColor:   "#0A0A0A",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`} suppressHydrationWarning>
      <body className="bg-brand-black text-brand-white antialiased">
        <CartProvider>
          <CustomCursor />
          <ScrollProgressBar />
          <Header />
          <main className="page-main">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
