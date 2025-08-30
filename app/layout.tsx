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
  title: "Claudable — Modern, Elegant AI-Powered Apps",
  description:
    "Claudable helps teams design and ship beautiful full‑stack web apps with premium UX, performance, and developer ergonomics.",
  metadataBase: new URL("https://claudable.example"),
  openGraph: {
    title: "Claudable — Modern, Elegant AI-Powered Apps",
    description:
      "Design and ship beautiful full‑stack apps faster with a premium, minimal aesthetic.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Claudable — Modern, Elegant AI-Powered Apps",
    description:
      "Design and ship beautiful full‑stack apps faster with a premium, minimal aesthetic.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground selection:bg-brand/20 selection:text-brand-900`}
      >
        {children}
      </body>
    </html>
  );
}
