import type { Metadata } from "next";
import { Geist } from "next/font/google";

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
      className={`${geistSans.variable} h-full antialiased`}
    >
      <body className="min-h-screen bg-background text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
        >
          <FramerLazy>
            <a
              href="#main-content"
              className="sr-only fixed left-4 top-4 z-[100] rounded-lg bg-background px-4 py-3 font-semibold text-foreground shadow-lg focus:not-sr-only"
            >
              Skip to content
            </a>
            <Navbar />

            <main id="main-content" tabIndex={-1} className="relative flex-1">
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