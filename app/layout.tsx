import type { Metadata, Viewport } from "next";
import { JetBrains_Mono } from "next/font/google";
import "./globals.css";

const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  title: "AWS Student Builder Group – BVRIT",
  description: "A student-driven technology community at BVRIT focused on cloud computing, AWS, hands-on learning, open source and collaborative project building. Learn. Build. Innovate.",
};

export const viewport: Viewport = { themeColor: "#0b0b0c", colorScheme: "dark" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={mono.variable} suppressHydrationWarning>
      <head>
        {/* Runs before first paint: reduced-motion users skip the intro (no flash of the overlay). */}
        <script dangerouslySetInnerHTML={{ __html: `try{if(matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.dataset.intro="skip"}catch(e){}` }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
