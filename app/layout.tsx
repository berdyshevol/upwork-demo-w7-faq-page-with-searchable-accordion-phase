import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FAQ — Searchable Accordion Demo",
  description:
    "Live-search FAQ page with category filters, accordions, and helpful-vote counters.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
