import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Providers } from "./providers";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Mood2Music — AI-Powered Playlist Generator",
  description:
    "Describe your mood and let AI generate the perfect Spotify playlist. Powered by OpenAI and the Spotify Web API.",
  openGraph: {
    title: "Mood2Music",
    description: "AI-powered Spotify playlist generation based on your mood",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} antialiased min-h-screen`}>
        <div className="gradient-bg" />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
