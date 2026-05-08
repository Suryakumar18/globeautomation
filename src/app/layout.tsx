import type { Metadata } from "next";
import { Inter } from "next/font/google";
import ThemeProvider from "@/components/ThemeProvider";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Globe Automation | Reliable Power & Energy Solutions - Coimbatore",
  description:
    "Globe Automation is a leading provider of UPS Systems, Batteries, Stabilizers, Inverters & Solar Power Solutions in Coimbatore, Tamil Nadu. Trusted by 500+ clients for reliable power backup and solar installations.",
  keywords:
    "UPS Dealers Coimbatore, Solar System Installation Coimbatore, Battery Dealers, Stabilizer Suppliers, Inverter Services, Industrial Power Solutions, Power Backup Solutions, Globe Automation",
  openGraph: {
    title: "Globe Automation | Reliable Power & Energy Solutions",
    description:
      "Trusted UPS, Battery, Stabilizer & Solar System Experts in Coimbatore.",
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body className="min-h-screen font-sans">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
