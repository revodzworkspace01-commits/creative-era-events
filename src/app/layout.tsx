import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "CREATIVE ERA EVENTS — Corporate, PSU & Government Event Infrastructure",
  description:
    "End-to-end event infrastructure and turnkey execution exclusively for Corporate, PSU, and Government mandates. 1500+ events delivered across India from Indore HQ.",
  keywords: [
    "Corporate Event Infrastructure India",
    "PSU Event Execution",
    "Government Summit Production",
    "Turnkey Event Engineering Indore",
    "Creative Era Events",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} dark scroll-smooth`}
    >
      <body className="min-h-screen bg-[#08090B] text-[#F4F4F5] font-sans antialiased selection:bg-[#E58A2B]/30 selection:text-[#F4F4F5] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
