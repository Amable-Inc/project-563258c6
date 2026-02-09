import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MangoSports - The Athletic Mango Kicking Goals",
  description: "Experience the fruit that's kicking goals! Discover how mangoes fuel athletic performance with natural energy, vitamins, and nutrients. The perfect sports snack.",
  keywords: ["mango", "sports nutrition", "athletic fruit", "healthy snacks", "vitamin C", "energy boost", "mango benefits"],
  authors: [{ name: "MangoSports Team" }],
  openGraph: {
    title: "MangoSports - The Athletic Mango",
    description: "The fruit that's kicking goals! Packed with natural energy and nutrients for athletes.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "MangoSports - The Athletic Mango",
    description: "The fruit that's kicking goals! Packed with natural energy and nutrients.",
  },
  viewport: "width=device-width, initial-scale=1",
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="canonical" href="https://mangosports.com" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
