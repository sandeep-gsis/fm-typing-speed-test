import type { Metadata } from "next";
import { Sora } from "next/font/google";

import "./globals.css";
import Header from "@/components/Header";
import Stats from "@/components/Stats";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  title: "FM - Typing Speed Test",
  description: "Coded by Sandeep Chandran",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sora.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col container text-xl">
        <Header />
        <Stats />
        {children}
      </body>
    </html>
  );
}
