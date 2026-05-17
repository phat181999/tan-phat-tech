import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Tấn Phát Tech – Premium Electronics & Gadgets",
  description:
    "Discover the latest premium smartphones, laptops, and tech accessories at Tấn Phát Tech. Quality guaranteed with expert support.",
  keywords: "Tấn Phát Tech, electronics, smartphones, laptops, gadgets, Vietnam",
  openGraph: {
    title: "Tấn Phát Tech – Premium Electronics & Gadgets",
    description:
      "Discover the latest premium smartphones, laptops, and tech accessories.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className={`${inter.variable} ${playfair.variable}`} suppressHydrationWarning>
      <body className="min-h-screen antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
