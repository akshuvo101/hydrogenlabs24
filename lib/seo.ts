import type { Metadata } from "next";

const siteConfig = {
  name: "Webtila",
  title: "Webtila | Premium Web Templates & Full-Stack Web Solutions",
  description:
    "Webtila creates premium web templates, UI kits, and modern full-stack web solutions for startups, businesses, and developers.",

  url: "https://webtila.com",

  ogImage: "/og-image.jpg",

  creator: "Webtila",

  keywords: [
    "Webtila",
    "Next.js Templates",
    "React Templates",
    "UI Kits",
    "Website Templates",
    "Landing Pages",
    "Portfolio",
    "Business Website",
    "Restaurant Website",
    "E-commerce Template",
    "SaaS Template",
    "Next.js",
    "React",
    "Tailwind CSS",
    "TypeScript",
    "Stripe",
  ],
};

export const defaultMetadata: Metadata = {
  metadataBase: new URL(siteConfig.url),

  title: {
    default: siteConfig.title,
    template: "%s | Webtila",
  },

  description: siteConfig.description,

  keywords: siteConfig.keywords,

  authors: [
    {
      name: siteConfig.creator,
    },
  ],

  creator: siteConfig.creator,

  publisher: siteConfig.creator,

  applicationName: siteConfig.name,

  category: "Technology",

  openGraph: {
    title: siteConfig.title,

    description: siteConfig.description,

    url: siteConfig.url,

    siteName: siteConfig.name,

    locale: "en_US",

    type: "website",

    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: siteConfig.title,

    description: siteConfig.description,

    images: [siteConfig.ogImage],
  },

  robots: {
    index: true,
    follow: true,

    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  icons: {
    icon: [
      {
        url: "/favicon.ico",
      },
      {
        url: "/favicon-32x32.png",
        sizes: "32x32",
        type: "image/png",
      },
      {
        url: "/favicon-16x16.png",
        sizes: "16x16",
        type: "image/png",
      },
    ],
    apple: [
      {
        url: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },

  manifest: "/site.webmanifest",
};

export const site = siteConfig;