"use client"

import { Icons } from "@/components/icons"
import { Button } from "@/components/ui/button"

import { PRICING_TIERS } from "@/config"
import { cn } from "@/utils"

export const UpgradePageContent = ({ plan }: { plan: string }) => {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="mt-2 text-xl/8 font-medium tracking-tight text-gray-900">
          Current Plan: {plan}
        </h1>
        <p className="text-sm/6 text-gray-600 max-w-prose">
          Thank you for investing with Sinphox. Find your new desired investment
          plan below.
        </p>
      </div>

      <div className="mt-5 flex flex-col items-center gap-6 lg:flex-row lg:justify-center">
        {PRICING_TIERS.filter(
          (item) => item.title.toLowerCase() !== plan.toLowerCase()
        ).map((tier, index) => (
          <div
            key={index}
            className={cn(
              "w-full rounded-3xl border border-[#F1F1F1] bg-white p-[2.3rem] shadow-[0_7px_14px_#EAEAEA]",
              tier.inverse === true && "bg-brand-600 text-white"
            )}
          >
            <div className="flex flex-col justify-between">
              <h3
                className={cn(
                  "text-lg font-bold text-black/50 font-san",
                  tier.inverse === true && "text-white/60"
                )}
              >
                {tier.title}
              </h3>
            </div>

            <div className="mt-[30px] flex items-baseline gap-1">
              <span className="text-6xl font-san font-bold leading-none tracking-tighter">
                {tier.weeklyROI + "%"}
              </span>
              <span
                className={cn(
                  "text-sm font-bold font-san uppercase tracking-tight text-black/50",
                  tier.popular && "text-white"
                )}
              >
                weekly
              </span>
            </div>

            <Button
              variant={"outline"}
              className={cn(
                "mt-[30px] w-full rounded-full font-san text-base",
                tier.inverse === true && "border-white bg-white text-black"
              )}
            >
              {tier.buttonText}
            </Button>

            <ul className="mt-8 grid grid-cols-1 gap-4 text-sm/6">
              {tier.features.map((feature, index) => (
                <li
                  key={index}
                  className="flex items-center gap-4 text-sm/6 font-san"
                >
                  <div className="min-w-5">
                    {tier.popular ? (
                      <Icons.check fill="white" size={20} className="size-5" />
                    ) : (
                      <Icons.check
                        fill="#3659B1"
                        size={20}
                        className="size-5"
                      />
                    )}
                  </div>

                  <p>{feature}</p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}
