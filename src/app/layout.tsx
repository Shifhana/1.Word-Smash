import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-nunito",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Word Smash",
  description: "A tiny word-learning game for young children"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={nunito.variable}>
      <body className="flex min-h-screen items-center justify-center">
        {children}
      </body>
    </html>
  );
}
