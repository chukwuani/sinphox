import type { Metadata } from "next"
import { DM_Sans, EB_Garamond } from "next/font/google"
import { GeistSans } from "geist/font/sans"

import { Toaster } from "@/components/ui/sonner"
import { Providers } from "@/components/providers"
import { cn } from "@/utils"

import "./globals.css"
import { ClerkProvider } from "@clerk/nextjs"
import { siteConfig } from "@/config"

const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-sans" })
const eb_garamond = EB_Garamond({
  subsets: ["latin"],
  variable: "--font-heading",
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL!),
  title: {
    default: siteConfig.title,
    template: `%s - ${siteConfig.title}`,
  },
  description: siteConfig.description,
  icons: ["/Sinphox-Logo-Small.png"],
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.title,
    images: [siteConfig.ogImage],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
    creator: "@_stevecodes",
  },
  authors: [
    {
      name: "Stephen",
      url: "https://www.stevecodes.netlify.app",
    },
  ],
  keywords: [
    "cloud hosting",
    "enterprise hosting",
    "cloud infrastructure",
    "managed hosting",
    "cloud computing",
    "scalable hosting",
    "cloud platform",
    "secure hosting",
    "dedicated servers",
    "cloud deployment",
    "cloud hosting",
    "cloud server",
    "vps",
    "vps hosting",
    "vps server",
    "vps server hosting",
    "virtual private server",
    "SSD servers",
    "SSD hosting",
    "SSD cloud hosting",
    "linux hosting",
    "linux server",
    "linux vps",
    "centos server",
    "centos vps",
    "debian server",
    "debian vps",
    "fedora server",
    "freebsd server",
    "freebsd vps",
    "ubuntu server",
    "ubuntu vps",
    "windows server",
    "windows vps",
  ],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <ClerkProvider>
      <html
        lang="en"
        className={cn(
          dmSans.variable,
          eb_garamond.variable,
          GeistSans.variable
        )}
      >
        <body className="min-h-[calc(100vh-1px)] flex flex-col font-san bg-background text-primary antialiased relative flex-1 overflow-x-hidden">
          <Providers>{children}</Providers>
          <Toaster richColors />
        </body>
      </html>
    </ClerkProvider>
  )
}
