import type { Metadata } from "next";
import { Press_Start_2P, Space_Mono, Exo_2 } from "next/font/google";
import "./globals.css";

// Pixel/retro font for headings
const pressStart = Press_Start_2P({
  weight: "400",
  variable: "--font-press-start",
  subsets: ["latin"],
  display: "swap",
});

// Monospace font for code/labels
const spaceMono = Space_Mono({
  weight: ["400", "700"],
  variable: "--font-space-mono",
  subsets: ["latin"],
  display: "swap",
});

// Modern sans-serif for body text
const exo2 = Exo_2({
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-exo-2",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ATS Destroyer 9000 - Gotta Catch That Job",
  description: "A satirical meme website that generates Pokémon-styled fake resumes to expose broken ATS hiring systems",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${pressStart.variable} ${spaceMono.variable} ${exo2.variable} antialiased`}
        style={{ fontFamily: "var(--font-exo-2)" }}
      >
        {children}
      </body>
    </html>
  );
}
