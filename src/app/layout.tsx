import type { Metadata } from "next";
import {
  JetBrains_Mono,
  Playfair_Display,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { SiteShell } from "@/components/SiteShell";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "acuraFP | Every Space Tells a Story. We Draw It.",
    template: "%s | acuraFP Floor Plans",
  },
  description:
    "acuraFP is a Colombo-based real estate floor plan studio in Sri Lanka delivering accurate, visually compelling 2D & 3D floor plans for property professionals in the UK, Australia, Canada, Spain, and worldwide.",
  keywords: [
    "acuraFP",
    "floor plans Sri Lanka",
    "Colombo floor plan company",
    "UK real estate floor plans",
    "Australia 2D 3D floor plans",
    "Canada MLS floor plans",
    "Spain property floor plans",
    "architectural drafting",
  ],
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png" },
    ],
    shortcut: "/icon.png",
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${playfair.variable} ${jetbrains.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-[#fcfbf9] text-[#0b1d33]">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
