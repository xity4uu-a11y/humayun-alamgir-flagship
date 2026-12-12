import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "HUMAYUN ALAMGIR — Bespoke Menswear, Groom Couture & Formal House",
  description:
    "The House of Humayun Alamgir. Bespoke wedding sherwanis, hand-embroidered prince coats, Savile-cut tuxedos, festive kurtas, and women's couture across Karachi, Lahore, Faisalabad & worldwide.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${cormorant.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#FAF8F4] text-[#0E0E0D] antialiased selection:bg-[#0E0E0D] selection:text-[#FAF8F4]">
        {children}
      </body>
    </html>
  );
}
