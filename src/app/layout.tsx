import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Frontier — Onchain Patronage for the Regenerative Frontier",
  description:
    "Support ecosystems. Receive living records. Become a steward of the territory. Frontier transforms environmental support into living digital stewardship through seamless onchain patronage.",
  keywords: ["regenerative", "environmental", "NFT", "stewardship", "onchain", "LATAM"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="grain">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
