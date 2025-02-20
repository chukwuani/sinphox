"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { useQueryState } from "nuqs"

import { PRICING, PRODUCT_CATEGORIES } from "@/config"
import { cn, currencyFormatter, currencyFormatterShort } from "@/utils"

import { Icons } from "@/components/icons"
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table"
import { useFeaturesStore } from "@/store/useFeatures"

type PRICING = typeof PRICING

const PricingCard = () => {
  const [hosting, setHosting] = useQueryState("hosting")
  const [pricing, setPricing] = useState<PRICING>([])
  const [tabVal, setTabVal] = useState("")

  const { setSpecs } = useFeaturesStore((state) => state)

  useEffect(() => {
    const result = PRICING.filter(
      (item) => item.category.id === (hosting || PRODUCT_CATEGORIES.CLOUD)
    )

    setPricing(result)
  }, [hosting])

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
            setHosting(newValue)
          }}
          defaultValue={hosting || PRODUCT_CATEGORIES.CLOUD}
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

            <SelectItem className="capitalize" value="web hosting">
              web hosting
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      {pricing.map((category) => {
        if (category.type === "direct") {
          return (
            <Card
              key={category.category.name}
              className="w-full font-san shadow-none border-none mt-6 px-0"
            >
              <CardHeader className="px-0">
                <CardTitle className="text-3xl font-normal capitalize">
                  {category.category.name}
                </CardTitle>
                <CardDescription className="!my-4 font-san text-lg tracking-tight text-muted-foreground">
                  {category.description}
                </CardDescription>
              </CardHeader>

              <CardContent className="px-0">
                <div className="container px-0 mx-auto">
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
                            {currencyFormatterShort.format(tier.price)}
                          </div>
                          <p className="text-base text-muted-foreground">
                            Per month
                          </p>
                        </CardHeader>
                        <CardContent className="grid gap-6">
                          {tier.inverse ? (
                            <Link
                              target="_blank"
                              rel="noopener noreferrer"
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
                              target="_blank"
                              rel="noopener noreferrer"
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
            </Card>
          )
        } else {
          return (
            <Card
              key={category.category.name}
              className="w-full font-san shadow-none border-none mt-6 px-0"
            >
              <CardHeader className="px-0">
                <CardTitle className="text-3xl font-normal capitalize">
                  {category.category.name}
                </CardTitle>

                <CardDescription className="!my-4 font-san text-lg tracking-tight text-muted-foreground">
                  {category.description}
                </CardDescription>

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
              </CardHeader>

              <CardContent
                key={
                  (
                    category.groups.find((item) => item.name === tabVal) ||
                    category.groups[0]
                  ).name
                }
                className="px-0"
              >
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Memory</TableHead>
                      <TableHead>vCPU</TableHead>
                      <TableHead>Transfer</TableHead>
                      <TableHead>SSD</TableHead>
                      <TableHead>$/hr</TableHead>
                      <TableHead>$/mo</TableHead>
                      <TableHead />
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <>
                      {(
                        category.groups.find((item) => item.name === tabVal) ||
                        category.groups[0]
                      ).tiers.map((tier, index) => (
                        <TableRow key={tier.price + index}>
                          {tier.features.map((feat) => (
                            <TableCell key={feat}>{feat}</TableCell>
                          ))}

                          <TableCell>
                            {currencyFormatter.format(tier.price)}
                          </TableCell>

                          <TableCell className="flex items-center justify-center">
                            <Link
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() =>
                                setSpecs(
                                  "I want" +
                                    category.groups.find(
                                      (item) => item.name === tabVal
                                    )?.name +
                                    tier.features.join(", ")
                                )
                              }
                              href={tier.href}
                              prefetch
                              className={cn(
                                "w-full !rounded-full",
                                buttonVariants({
                                  variant: "default",
                                  size: "sm",
                                })
                              )}
                            >
                              {tier.buttonText}
                            </Link>
                          </TableCell>
                        </TableRow>
                      ))}
                    </>
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          )
        }
      })}

      {hosting === "web hosting" && (
        <div
          className={
            "bg-background mx-auto mt-16 max-w-2xl rounded-3xl border sm:mt-20 lg:mx-0 lg:flex lg:max-w-none"
          }
        >
          <div className="p-8 sm:p-10 lg:flex-auto">
            <h3 className="font-san text-3xl font-semibold tracking-tight text-primary">
              Web Hosting
            </h3>

            <p className=" mt-5 font-san text-base tracking-tight text-muted-foreground">
              Get your website online with our web hosting plans. Our plans are
              designed to grow with your business.
            </p>

            <div className="mt-6 flex items-center gap-x-4">
              <h4 className="flex-none text-sm font-semibold leading-6 text-brand-700">
                What's included
              </h4>
              <div className="h-px flex-auto bg-border" />
            </div>

            <ul className="mt-8 grid grid-cols-1 gap-4 text-sm/6 text-muted-foreground sm:grid-cols-2 sm:gap-6">
              {[
                "100 GB SSD storage",
                "Control panel",
                "Unlimited free SSL",
                "Unlimited bandwidth",
                "99.9% uptime guarantee",
                "24/7 support",
              ].map((feature) => (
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
                  Everything you need to create your website.
                </p>

                <p className="mt-6 flex items-baseline justify-center gap-x-2">
                  <span className="text-5xl font-bold tracking-tight text-primary">
                    Free
                  </span>
                </p>

                <Link
                  target="_blank"
                  rel="noopener noreferrer"
                  href={"/products/web-hosting"}
                  className={cn(
                    buttonVariants({ variant: "default" }),
                    "mt-6 px-20"
                  )}
                >
                  Get started
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default PricingCard
