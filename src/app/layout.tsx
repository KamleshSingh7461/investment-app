import type { Metadata } from "next";
import { Outfit } from "next/font/google"; // Premium financial feel
import Navbar from "../components/Navbar";
import { PortfolioProvider } from "@/context/PortfolioContext";
import { ToastProvider } from "@/context/ToastContext";
import "./globals.css";

const outfit = Outfit({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Money Maker - Invest & Trade",
  description: "Indian Stock Market Virtual Trading App",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={outfit.className}>
        <ToastProvider>
          <PortfolioProvider>
            <Navbar />
            {children}
          </PortfolioProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
