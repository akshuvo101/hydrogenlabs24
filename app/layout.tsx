import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";

import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import DeferredWidgets from "@/components/layout/deferred-widgets";

import { defaultMetadata } from "@/lib/seo";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { FramerLazy } from "@/components/providers/framer-lazy";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/* Global SEO */
export const metadata: Metadata = defaultMetadata;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-screen bg-background text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
        >
          <FramerLazy>
            <Navbar />

            <main className="relative flex-1">
              {children}
            </main>

            <Footer />
            <DeferredWidgets />
          </FramerLazy>
        </ThemeProvider>
      </body>
    </html>
  );
}