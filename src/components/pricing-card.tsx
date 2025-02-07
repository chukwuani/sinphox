"use client"

import { Icons } from "@/components/icons"

import { PRICING, PRODUCT_CATEGORIES } from "@/config"
import { cn, currencyFormatter } from "@/utils"
import Link from "next/link"
import { Button, buttonVariants } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useEffect, useState } from "react"

type PRICING = typeof PRICING

const PricingCard = () => {
  const [pricing, setPricing] = useState<PRICING>([])
  const [filter, setFilter] = useState<string>(PRODUCT_CATEGORIES.CLOUD)
  const [tabVal, setTabVal] = useState("")

  useEffect(() => {
    const result = PRICING.filter((item) => item.category.id === filter)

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

      <Card className="w-full font-san shadow-none border-none mt-6 px-0">
        {pricing.map((category) => {
          if (category.type === "direct") {
            return (
              <CardContent key={category.category.id} className="px-0">
                <div className="container px-0 md:px-4 py-16 mx-auto">
                  <div className="grid gap-8 md:grid-cols-3">
                    {category.tiers.map((tier) => (
                      <Card
                        key={tier.title}
                        className={cn(
                          "relative bg-white",
                          tier.popular && "border-2 border-brand-700"
                        )}
                      >
                        <CardHeader className="pb-8">
                          <h3 className="flex items-baseline text-xl font-normal mb-6">
                            {tier.title}
                          </h3>
                          <div className="flex items-baseline text-5xl font-normal">
                            {currencyFormatter.format(tier.price)}
                          </div>
                          <p className="text-base text-muted-foreground">
                            Per month
                          </p>
                        </CardHeader>
                        <CardContent className="grid gap-6">
                          {tier.inverse ? (
                            <Link
                              href={tier.href}
                              prefetch
                              className={cn(
                                "w-full !rounded-full !text-lg",
                                buttonVariants({ variant: "outline" })
                              )}
                            >
                              {tier.buttonText}
                            </Link>
                          ) : (
                            <Link
                              href={tier.href}
                              prefetch
                              className={cn(
                                "w-full !rounded-full !text-lg",
                                buttonVariants({ variant: "default" })
                              )}
                            >
                              {tier.buttonText}
                            </Link>
                          )}

                          <div className="grid gap-5">
                            <h4 className="flex-none text-sm font-semibold leading-6 text-brand-700">
                              What's included
                            </h4>
                            <ul className="grid gap-4">
                              {tier.features.map((feat) => (
                                <li
                                  key={feat}
                                  className="flex items-center gap-2"
                                >
                                  <section className="size-5">
                                    <Icons.check
                                      fill="#007D2E"
                                      className="size-5"
                                    />
                                  </section>

                                  <span>{feat}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </CardContent>
            )
          } else {
            return (
              <>
                <CardHeader key={category.category.id} className="px-0">
                  <Tabs defaultValue={category.groups[0].name} className="mb-4">
                    <TabsList>
                      {category.groups.map((group) => (
                        <TabsTrigger
                          key={group.name}
                          value={group.name}
                          className="px-6"
                          onClick={() => setTabVal(group.name)}
                        >
                          {group.name}
                        </TabsTrigger>
                      ))}
                    </TabsList>
                  </Tabs>
                  <CardDescription className="!mt-6 font-san text-lg tracking-tight text-muted-foreground">
                    {category.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="px-0">
                  <div className="container px-0 py-16 mx-auto">
                    <div className="grid gap-8 md:grid-cols-3">
                      {(
                        category.groups.find((item) => item.name === tabVal) ||
                        category.groups[0]
                      ).tiers.map((tier) => (
                        <Card
                          key={tier.title}
                          className={cn(
                            "relative bg-white",
                            tier.popular && "border-2 border-brand-700"
                          )}
                        >
                          <CardHeader className="pb-8">
                            <div className="flex items-baseline text-5xl font-normal">
                              {currencyFormatter.format(tier.price)}
                            </div>
                            <p className="text-base text-muted-foreground">
                              Per month
                            </p>
                          </CardHeader>
                          <CardContent className="grid gap-6">
                            {tier.inverse ? (
                              <Link
                                href={tier.href}
                                prefetch
                                className={cn(
                                  "w-full !rounded-full !text-lg",
                                  buttonVariants({ variant: "outline" })
                                )}
                              >
                                {tier.buttonText}
                              </Link>
                            ) : (
                              <Link
                                href={tier.href}
                                prefetch
                                className={cn(
                                  "w-full !rounded-full !text-lg",
                                  buttonVariants({ variant: "default" })
                                )}
                              >
                                {tier.buttonText}
                              </Link>
                            )}

                            <div className="grid gap-5">
                              <h4 className="flex-none text-sm font-semibold leading-6 text-brand-700">
                                What's included
                              </h4>
                              <ul className="grid gap-4">
                                {tier.features.map((feat) => (
                                  <li
                                    key={feat}
                                    className="flex items-center gap-2"
                                  >
                                    <section className="size-5">
                                      <Icons.check
                                        fill="#007D2E"
                                        className="size-5"
                                      />
                                    </section>

                                    <span>{feat}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </>
            )
          }
        })}
      </Card>
    </div>
  )
}

export default PricingCard
