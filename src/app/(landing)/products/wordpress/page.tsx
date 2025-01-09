import { Metadata } from "next"
import Link from "next/link"

import { cn } from "@/utils"
import { PRICING_TIERS, PRODUCT_CATEGORIES } from "@/config"

import { Button, buttonVariants } from "@/components/ui/button"
import ReserveForm from "@/components/reserve-form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Icons } from "@/components/icons"

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL!),
  title: "Wordpress",
}

export default function Component() {
  const packages = PRICING_TIERS.filter(
    (item) => item.category === PRODUCT_CATEGORIES.WORDPRESS
  ).map((item) => item.title)

  return (
    <div className="relative w-full min-h-screen bg-background p-6 lg:p-12 flex items-center justify-center overflow-hidden">
      <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-12 items-start z-10">
        <div className="space-y-12">
          <div className="space-y-6">
            <h1 className="text-5xl font-normal tracking-tight">
              Experience worry-free WordPress hosting backed by experts.
            </h1>
            <p className="mt-6 text-lg font-san font-light text-muted-foreground max-w-prose text-pretty">
              Experience enterprise-grade WordPress hosting with automatic
              updates, daily backups, and dedicated security monitoring. Backed
              by WordPress experts and engineered for peak performance, all your
              hosting needs are covered in one powerful platform.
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

        <ReserveForm productName="Wordpress" packages={packages} />
      </div>

      <Icons.wordpress className="absolute right-0 scale-150 rotate-45 opacity-10 lg:opacity-50 size-[500px]" />
    </div>
  )
}
