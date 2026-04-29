import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Cairo } from "next/font/google"; // High-end professional fonts
import "./globals.css";
import CustomCursor from "../components/CustomCursor";
import { Providers } from "@/components/Providers";
import PageLoader from "../components/PageLoader";

const jakarta = Plus_Jakarta_Sans({ 
  subsets: ["latin"], 
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const cairo = Cairo({
  subsets: ["latin", "arabic"],
  weight: ["400", "600", "700", "900"],
  variable: "--font-cairo",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Zeyad Elassad | Advanced Front-End Engineer",
  description: "Boutique digital experiences and high-performance engineering.",
};

import dynamic from 'next/dynamic';

const Background3D = dynamic(() => import('../components/Background3D'));

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${cairo.variable}`}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
      </head>
      <body className="antialiased">
        <div className="noise-layer" />
        <Providers>
          <Background3D />
          <PageLoader />
          <CustomCursor />
          {children}
        </Providers>
      </body>
    </html>
  );
}
