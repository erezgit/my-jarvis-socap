import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/sidebar";
import { MobileNavProvider } from "@/contexts/mobile-nav";
import { MobileHeader } from "@/components/mobile-header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Jarvis KB",
  description: "Internal documentation and tickets dashboard",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <MobileNavProvider>
          <div className="flex h-screen flex-col md:flex-row">
            {/* Mobile Header - only visible on mobile */}
            <MobileHeader />

            {/* Sidebar - hidden on mobile, visible on md+ */}
            <Sidebar />

            <main className="flex-1 overflow-auto">
              {children}
            </main>
          </div>
        </MobileNavProvider>
      </body>
    </html>
  );
}
