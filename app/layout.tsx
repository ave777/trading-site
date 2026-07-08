import type { Metadata } from "next";
import { Sora } from "next/font/google";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
});

export const metadata: Metadata = {
  title: "Trading Channel",
  description: "Premium Trading Signals",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" className={`${sora.variable} h-full antialiased`}>
      <body className="min-h-full bg-black text-white">
        {children}
      </body>
    </html>
  );
}