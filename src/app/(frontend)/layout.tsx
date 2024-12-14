import type { Metadata } from "next"
import { DM_Sans, EB_Garamond } from "next/font/google"
import { GeistSans } from "geist/font/sans"

import { Toaster } from "@/components/ui/sonner"
import { Providers } from "@/components/providers"
import { cn } from "@/utils"

import "./globals.css"
import { ClerkProvider } from "@clerk/nextjs"

const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-sans" })
const eb_garamond = EB_Garamond({
  subsets: ["latin"],
  variable: "--font-heading",
})

export const metadata: Metadata = {
  title: "Sinphox",
  description: "Created using jStack",
  icons: ["/Sinphox-Logo-Small.png"],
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
        <body className="min-h-[calc(100vh-1px)] flex flex-col font-san bg-background text-primary antialiased">
          <main className="relative flex-1 flex flex-col overflow-hidden">
            <Providers>{children}</Providers>
            <Toaster richColors />
          </main>
        </body>
      </html>
    </ClerkProvider>
  )
}
