import type { Metadata, Viewport } from "next";
import { Figtree } from "next/font/google";
import { company } from "./content";
import "./globals.css";

const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree" });

export const metadata: Metadata = {
  title: `${company.name} | Software for offices and colleges`,
  description: company.description,
};

export const viewport: Viewport = { themeColor: "#ffd257" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={figtree.variable}>
      <body>{children}</body>
    </html>
  );
}
