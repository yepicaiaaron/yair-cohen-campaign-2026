import type { Metadata } from "next";
import { Inter, Barlow_Condensed } from "next/font/google";
import "./globals.css";
import ChatWidget from "@/components/ChatWidget";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Yair Cohen | Reform UK — Your Local Councillor",
  description:
    "Yair Cohen — renowned Internet Lawyer, 25 years fighting for justice. Reform UK candidate committed to tackling crime and solving youth unemployment.",
  keywords: ["Yair Cohen", "Reform UK", "local councillor", "Internet lawyer", "tackling crime", "youth unemployment"],
  openGraph: {
    title: "Yair Cohen | Reform UK Candidate",
    description: "25 years fighting for justice. Now fighting for your community.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${barlowCondensed.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased">
        {children}
        <ChatWidget />
      </body>
    </html>
  );
}
