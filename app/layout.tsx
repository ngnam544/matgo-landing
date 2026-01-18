import type { Metadata } from "next";
import { Oswald } from "next/font/google";
import "./globals.css";
import TrackingScripts from "../components/TrackingScripts";

const oswald = Oswald({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-oswald" });

export const metadata: Metadata = {
  title: "MATGO | The Ultimate Battle of Wits",
  description: "Enter the shadow world of Matgo. Outsmart your opponent. Seize the points.",
  keywords: "MATGO, card game, strategy, korean poker, k-drama game, points",
  openGraph: {
    title: "MATGO | The Ultimate Battle of Wits",
    description: "Enter the shadow world of Matgo. Outsmart your opponent. Seize the points.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <TrackingScripts />
      </head>
      <body
        suppressHydrationWarning
        className={`${oswald.variable} antialiased selection:bg-[#FF004E] selection:text-white bg-[#0f0f0f] text-white overflow-x-hidden`}
        style={{ fontFamily: 'var(--font-oswald), sans-serif' }}
      >
        {children}
      </body>
    </html>
  );
}
