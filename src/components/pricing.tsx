"use client"

import { cn } from "@/utils"
import { Button } from "./ui/button"
import { Icons } from "./icons"
import { PRICING_TIERS } from "@/config"

const Pricing = () => {
  return (
    <section className="p-6 md:py-12 md:px-12">
      <section className="w-full bg-background">
        <div className="container">
          <div className="max-w-[500px] flex flex-col justify-between gap-6 sm:gap-8 sm:flex-col sm:items-start">
            <h1 className="text-5xl sm:text-[3.5rem] font-san leading-[3.5rem] tracking-[-3.6px] font-normal mb-auto animate-fade-up">
              Choose a package that suits your needs
            </h1>

            <p className="text-lg sm:text-[1.25rem] !leading-7 font-san font-light text-primary/80 animate-fade-up">
              We offer a range of pricing plans to help you get the most out of
              our service
            </p>
          </div>
        </div>
      </section>

      <div className="mt-5 flex flex-col items-center gap-6 lg:flex-row lg:justify-center">
        {PRICING_TIERS.map((tier, index) => (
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
    </section>
  )
}

export default Pricing
