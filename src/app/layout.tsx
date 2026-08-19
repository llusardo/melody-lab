import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "melody-lab | Music Practice Tool",
  description:
    "Privacy-first music practice tool. Practice any song with A/B looping, speed/pitch control, and AI-powered source separation.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  );
}