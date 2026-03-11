import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Word Smash",
  description: "A tiny word-learning game for young children"
};

// Root layout wraps all pages
export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex min-h-screen items-center justify-center">
        {children}
      </body>
    </html>
  );
}

