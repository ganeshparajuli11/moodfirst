import type { Metadata } from "next";
import { Figtree, Tenor_Sans } from "next/font/google";
import "./globals.css";

const tenor = Tenor_Sans({ variable: "--font-tenor", weight: "400", subsets: ["latin"] });
const figtree = Figtree({ variable: "--font-figtree", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Low Sun by Slow Hours",
  description: "A perfume that starts as light and ends as smoke. Bergamot at nine, amber at noon, smoke by midnight.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${tenor.variable} ${figtree.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
