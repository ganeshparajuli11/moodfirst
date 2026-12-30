import type { Metadata } from "next";
import { Familjen_Grotesk } from "next/font/google";
import "./globals.css";

const familjen = Familjen_Grotesk({ variable: "--font-familjen", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Slow Hours: perfume, hour by hour",
  description: "Three perfumes, drawn hour by hour so you know what you will smell and how long it lasts.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${familjen.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
