import type { Metadata } from "next";
import { Barlow, Nunito_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-barlow",
});

const nunitoSans = Nunito_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-nunito-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  title: "RE Compass & RE Hub — High-Level Overview & 2027 Plans | REI Philippines",
  description:
    "Interactive 4:3 executive briefing on RE Compass and RE Hub for REI Philippines members and Tara Climate Foundation Philippines.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${barlow.variable} ${nunitoSans.variable} ${jetbrainsMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
