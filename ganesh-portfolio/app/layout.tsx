import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { DEVELOPER_INFO } from "@/lib/constants";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(DEVELOPER_INFO.siteUrl),
  title: {
    default: DEVELOPER_INFO.name,
    template: "%s | Ganesh Wakchaure",
  },
  verification: {
    google: "2lMZ3QSbVeiDLs8T5CFyZVWi83mAy5CtjEwmXiw4w9k",
  },
};

export const viewport: Viewport = {
  themeColor: "#020814",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en-IN"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-[#020814] text-slate-100 selection:bg-cyan-500/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
