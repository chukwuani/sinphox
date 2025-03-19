"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { useQueryState } from "nuqs"

import { PRICING, PRODUCT_CATEGORIES } from "@/config"
import { cn, formatCurrency } from "@/utils"

import { Icons } from "@/components/icons"
import { buttonVariants } from "@/components/ui/button"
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
import { useCountryCheck } from "@/hooks/use-country-check"

type PRICING = typeof PRICING

const PricingCard = () => {
  const [hosting, setHosting] = useQueryState("hosting")
  const [pricing, setPricing] = useState<PRICING>([])
  const [tabVal, setTabVal] = useState("")

  const { isNigeria, loading } = useCountryCheck()

  useEffect(() => {
    console.log(isNigeria, loading)
  }, [loading, isNigeria])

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
                          {isNigeria ? (
                            <div className="flex items-baseline text-5xl font-normal">
                              {formatCurrency(tier.price.nigeria, "NGN", false)}
                            </div>
                          ) : (
                            <div className="flex items-baseline text-5xl font-normal">
                              {formatCurrency(
                                tier.price.international,
                                "USD",
                                false
                              )}
                            </div>
                          )}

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

                      <TableHead>{isNigeria ? "₦/hr" : "$/hr"}</TableHead>
                      <TableHead>{isNigeria ? "₦/mo" : "$/mo"}</TableHead>
                      <TableHead />
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <>
                      {(
                        category.groups.find((item) => item.name === tabVal) ||
                        category.groups[0]
                      ).tiers.map((tier, index) => (
                        <TableRow key={tier.price.international + index}>
                          {tier.features.map((feat) => (
                            <TableCell key={feat}>{feat}</TableCell>
                          ))}

                          {/* HOURLY RATE */}
                          {isNigeria ? (
                            <TableCell>
                              {formatCurrency(
                                tier.price.hourly.nigeria,
                                "NGN",
                                true
                              )}
                            </TableCell>
                          ) : (
                            <TableCell>
                              {formatCurrency(
                                tier.price.hourly.international,
                                "USD",
                                false
                              )}
                            </TableCell>
                          )}

                          {/* MONTHLY RATE */}
                          {isNigeria ? (
                            <TableCell>
                              {formatCurrency(tier.price.nigeria, "NGN", false)}
                            </TableCell>
                          ) : (
                            <TableCell>
                              {formatCurrency(
                                tier.price.international,
                                "USD",
                                true
                              )}
                            </TableCell>
                          )}

                          <TableCell className="flex items-center justify-center">
                            <Link
                              target="_blank"
                              rel="noopener noreferrer"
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
    </div>
  )
}

export default PricingCard
