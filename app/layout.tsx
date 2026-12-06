import type { Metadata } from "next";
import Header from "@/components/Header";
import "./globals.css";

export const metadata: Metadata = {
  title: "CSE 412 Project Showcase",
  description: "Browse and share CSE 412 database projects.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen font-sans antialiased">
        <Header />
        <div className="mx-auto max-w-6xl px-4 py-8">{children}</div>
        <footer className="border-t border-gray-200 py-6 text-center text-sm text-gray-500">
          CSE 412 Project Showcase · Group 28 · Fall 2026
        </footer>
      </body>
    </html>
  );
}
