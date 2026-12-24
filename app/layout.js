import { Cormorant_Garamond, PT_Sans, PT_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AnnouncementBar from "@/components/AnnouncementBar";
import { restaurant } from "@/lib/site";

// Google fonts (Next.js inhe khud download karke fast serve karta hai)
const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});
const ptSans = PT_Sans({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-pt-sans",
});
const ptMono = PT_Mono({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-pt-mono",
});

export const metadata = {
  title: {
    default: `${restaurant.name} | Open-Hearth Restaurant, Paris 1er`,
    template: `%s | ${restaurant.name}`,
  },
  description:
    "A thirty-eight seat restaurant on Rue Saint-Honoré cooking over a single white oak hearth. Tasting menu and à la carte, Tuesday to Saturday.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${ptSans.variable} ${ptMono.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 bg-primary text-white px-4 py-2 rounded"
        >
          Skip to content
        </a>
        <AnnouncementBar />
        <Navbar />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
