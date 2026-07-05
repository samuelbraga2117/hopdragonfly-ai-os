import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HopDragonfly — Give your small business an AI workforce",
  description:
    "HopDragonfly is an AI Operating System for small business. Take a free AI assessment and get a 30-day roadmap with recommended AI agents.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
