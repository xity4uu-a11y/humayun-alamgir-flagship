import type { Metadata } from "next";
import "./globals.css";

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
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-[#FAF8F4] font-sans text-[#0E0E0D] antialiased selection:bg-[#0E0E0D] selection:text-[#FAF8F4]">
        {children}
      </body>
    </html>
  );
}
