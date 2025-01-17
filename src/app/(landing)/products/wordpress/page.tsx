import { Metadata } from "next"
import Link from "next/link"

import { cn } from "@/utils"
import { PRICING_TIERS, PRODUCT_CATEGORIES } from "@/config"

import { buttonVariants } from "@/components/ui/button"
import ReserveForm from "@/components/reserve-form"
import { Icons } from "@/components/icons"
import { Badge } from "@/components/ui/badge"
import { Heading } from "@/components/heading"

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL!),
  title: "Wordpress",
}

export default function Component() {
  const packages = PRICING_TIERS.filter(
    (item) => item.category === PRODUCT_CATEGORIES.WORDPRESS
  ).map((item) => item.title)

  return (
    <div className="relative pointer-events-none">
      {/* Coming Soon Overlay */}
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm flex flex-col items-center justify-center space-y-4 z-20 p-6 lg:p-12">
        <Badge
          className="mb-4 rounded-full text-base py-[0.5rem] bg-brand-700 text-white"
          variant="default"
        >
          Coming Soon!
        </Badge>

        <div className="mx-auto max-w-2xl flex flex-col items-center justify-center sm:text-center mb-16">
          <Heading className="text-center text-5xl leading-[52px] sm:text-[4.5rem] sm:leading-[4.5rem] font-san tracking-[-3.6px] font-normal">
            Our New WordPress Hosting Platform
          </Heading>
          <p className="mt-6 text-lg sm:text-[1.25rem] !leading-7 font-san font-light text-muted-foreground text-center text-pretty max-w-[500px]">
            We're working hard to bring you the best WordPress hosting
            experience. Stay tuned!
          </p>
        </div>
      </div>

      <div className="relative w-full bg-background p-6 lg:p-12 flex items-center justify-center overflow-hidden">
        <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-12 items-start z-10">
          <div className="space-y-12">
            <div className="space-y-6">
              <h1 className="text-5xl font-normal tracking-tight">
                Experience worry-free WordPress hosting backed by experts.
              </h1>
              <p className="mt-6 text-lg font-san font-light text-muted-foreground max-w-prose text-pretty">
                Experience enterprise-grade WordPress hosting with automatic
                updates, daily backups, and dedicated security monitoring.
                Backed by WordPress experts and engineered for peak performance,
                all your hosting needs are covered in one powerful platform.
              </p>
            </div>

            <div className="space-y-1">
              <h3 className="text-muted-foreground font-light">
                Don't know what to get?
              </h3>
              <div className="space-y-6">
                <Link
                  href="/pricing"
                  className={cn(
                    buttonVariants({ variant: "outline" }),
                    "inline-flex font-normal rounded-full"
                  )}
                >
                  View Pricing
                </Link>
              </div>
            </div>
          </div>

          {/* <ReserveForm productName="Wordpress" packages={packages} /> */}
        </div>

        <Icons.wordpress className="absolute right-0 scale-150 rotate-45 opacity-10 lg:opacity-50 size-[500px]" />
      </div>
    </div>
  )
}
