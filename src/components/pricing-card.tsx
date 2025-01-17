"use client"

import { Icons } from "@/components/icons"
import { buttonVariants } from "@/components/ui/button"

import { PRICING_TIERS, PRODUCT_CATEGORIES, PRODUCTS } from "@/config"
import { cn, currencyFormatter } from "@/utils"
import Link from "next/link"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useEffect, useState } from "react"

type PRICING = typeof PRICING_TIERS

const PricingCard = () => {
  const [pricing, setPricing] = useState<PRICING>([])
  const [filter, setFilter] = useState<string>(PRODUCT_CATEGORIES.CLOUD)

  useEffect(() => {
    const result = PRICING_TIERS.filter((item) => item.category === filter)

    setPricing(result)
  }, [filter])

  return (
    <div>
      <div className="group relative max-w-[600px] mx-auto mt-16">
        <label
          htmlFor="select-28"
          className="absolute start-1 top-0 z-10 block -translate-y-1/2 bg-background px-2 text-base font-normal text-[#6d7081] group-has-[:disabled]:opacity-50"
        >
          Type of hosting
        </label>
        <Select
          onValueChange={(newValue) => {
            setFilter(newValue)
          }}
          defaultValue={PRODUCT_CATEGORIES.CLOUD}
        >
          <SelectTrigger
            className="h-auto pb-[13px] pt-4 text-base font-light capitalize"
            id="select-28"
          >
            <SelectValue placeholder="Select hosting" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem className="capitalize" value={PRODUCT_CATEGORIES.CLOUD}>
              {PRODUCT_CATEGORIES.CLOUD}
            </SelectItem>

            <SelectItem className="capitalize" value={PRODUCT_CATEGORIES.BARE}>
              {PRODUCT_CATEGORIES.BARE}
            </SelectItem>

            {/* <SelectItem
              className="capitalize"
              value={PRODUCT_CATEGORIES.CLOUDGPU}
            >
              {PRODUCT_CATEGORIES.CLOUDGPU}
            </SelectItem>
            <SelectItem
              className="capitalize"
              value={PRODUCT_CATEGORIES.WORDPRESS}
            >
              {PRODUCT_CATEGORIES.WORDPRESS}
            </SelectItem>
            <SelectItem
              className="capitalize"
              value={PRODUCT_CATEGORIES.DATABASES}
            >
              {PRODUCT_CATEGORIES.DATABASES}
            </SelectItem>
            <SelectItem
              className="capitalize"
              value={PRODUCT_CATEGORIES.KUBERNETES}
            >
              {PRODUCT_CATEGORIES.KUBERNETES}
            </SelectItem> */}
          </SelectContent>
        </Select>
      </div>

      {pricing.map((tier, index) => (
        <div
          key={index}
          className={cn(
            "bg-background mx-auto mt-16 max-w-2xl rounded-3xl border sm:mt-20 lg:mx-0 lg:flex lg:max-w-none",
            tier.popular && "ring-1 ring-brand-700"
          )}
        >
          <div className="p-8 sm:p-10 lg:flex-auto">
            <h3 className="font-san text-3xl font-semibold tracking-tight text-primary">
              {tier.title}
            </h3>

            <p className=" mt-5 font-san text-base tracking-tight text-muted-foreground">
              {tier.description}
            </p>

            <div className="mt-6 flex items-center gap-x-4">
              <h4 className="flex-none text-sm font-semibold leading-6 text-brand-700">
                What's included
              </h4>
              <div className="h-px flex-auto bg-border" />
            </div>

            <ul className="mt-8 grid grid-cols-1 gap-4 text-sm/6 text-muted-foreground sm:grid-cols-2 sm:gap-6">
              {tier.features.map((feature) => (
                <li key={feature} className="flex gap-3">
                  <Icons.check fill="#007D2E" className="size-5" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          <div className="-mt-2 p-2 lg:mt-0 lg:w-full lg:max-w-md lg:flex-shrink-0">
            <div className="h-full rounded-2xl bg-[#f4f5ff] py-8 text-center lg:flex lg:flex-col lg:justify-center">
              <div className="mx-auto max-w-xs py-8">
                <p className="text-base font-semibold text-muted-foreground">
                  {tier.headline}
                </p>

                {tier.free ? (
                  <p className="mt-6 flex items-baseline justify-center gap-x-2">
                    <span className="text-5xl font-bold tracking-tight text-primary">
                      Free
                    </span>
                  </p>
                ) : (
                  <p className="mt-6 flex items-baseline justify-center gap-x-2">
                    <span className="text-4xl font-bold tracking-tight text-primary">
                      {currencyFormatter.format(tier.price)}
                    </span>
                    <span className="text-sm font-semibold leading-6 tracking-wide text-muted-foreground">
                      MONTHLY
                    </span>
                  </p>
                )}

                <Link
                  target="_blank"
                  rel="noopener noreferrer"
                  href={tier.href}
                  className={cn(
                    buttonVariants({ variant: "default" }),
                    "mt-6 px-20"
                  )}
                >
                  {tier.buttonText}
                </Link>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

export default PricingCard
