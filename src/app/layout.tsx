import "@/styles/global.css";

import * as React from "react";
import type { Metadata, Viewport } from "next";
import { env } from "@/env.mjs";
// import { Analytics } from '@vercel/analytics/react'

import { fontHeading, fontInter, fontUrbanist } from "@/config/fonts";
import { siteConfig } from "@/config/site";
// import { SmoothScrollProvider } from '@/providers/smooth-scroll-provider'
import { cn } from "@/lib/utils";
import { Toaster } from "@/components/ui/sonner";
import { TailwindIndicator } from "@/components/tailwind-indicator";
import { ReactScan } from "@/components/react-scan";
import { FontLoader } from "@/components/font-loader";
import { AuthProvider } from "@/providers/auth-provider";
import Providers from "@/app/providers";
import NextTopLoader from "nextjs-toploader";
// import { PageLoadingSpinner } from "@/components/page-loading-spinner";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  minimumScale: 1,
  maximumScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "white" },
    { media: "(prefers-color-scheme: dark)", color: "black" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(env.NEXT_PUBLIC_APP_URL),
  title: {
    default: siteConfig.name,
    template: `%s - ${siteConfig.name}`,
  },
  description: siteConfig.description,
  // authors: [
  //   {
  //     name: siteConfig.author,
  //     url: siteConfig.links.authorsWebsite,
  //   },
  // ],
  // creator: siteConfig.author,
  // keywords: siteConfig.keywords,

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: siteConfig.name,
    description: siteConfig.description,
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    creator: siteConfig.author,
  },
  icons: {
    icon: "/km/favicon/favicon.ico",
  },
  // manifest: `${siteConfig.url}/site.webmanifest`,
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default async function RootLayout({
  children,
}: RootLayoutProps): Promise<React.ReactElement> {
  const session = await getServerSession(authOptions);

  return (
    <html
      lang="en"
      className="overflow-x-hidden overflow-y-scroll"
      suppressHydrationWarning
    >
      <head>
        <meta httpEquiv="Cross-Origin-Opener-Policy" content="same-origin" />
        <FontLoader />
      </head>
      {env.REACT_SCAN === "true" && <ReactScan />}
      <body
        className={cn(
          "w-full bg-background bg-linear-to-r from-background to-orange-400/10 font-sans antialiased",
          fontInter.variable,
          fontUrbanist.variable,
          fontHeading.variable
        )}
      >
        <AuthProvider session={session}>
          <Providers>
            {/* <SmoothScrollProvider> */}
            {/* NextTopLoader for the top progress bar */}
            <NextTopLoader
              color="#2563eb"
              initialPosition={0.08}
              crawlSpeed={200}
              height={3}
              crawl={true}
              showSpinner={false}
              easing="ease"
              speed={200}
            />

            {/* PageLoadingSpinner for a centered spinner during longer loads */}
            {/* <PageLoadingSpinner
                variant="claude"
                position="center"
                delay={300}
              /> */}
            {children}
            {/* </SmoothScrollProvider> */}
          </Providers>
        </AuthProvider>
        <Toaster />
        <TailwindIndicator />
      </body>
    </html>
  );
}
