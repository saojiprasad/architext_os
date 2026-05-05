import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ArchitectOS",
  description: "AI-powered Interactive System Design Simulator"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body>{children}</body>
    </html>
  );
}
