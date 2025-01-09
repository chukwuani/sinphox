"use client"

import Link from "next/link"
import { ShinyButton } from "./shiny-button"
import { cn } from "@/utils"
import { buttonVariants } from "./ui/button"

const CallToAction = () => {
  return (
    <section className="flex flex-col lg:flex-row items-center justify-between gap-6">
      <h2 className="text-primary text-4xl max-md:text-center md:text-5xl font-normal tracking-[-2px] font-san max-w-[700px]">
        Ready for your High-Performance Cloud Hosting Journey?
      </h2>

      <div className="flex flex-wrap justify-center items-center gap-4 max-lg:w-full">
        <div className="w-fit">
          <ShinyButton
            href="/products"
            className="relative rounded-full z-10 py-3 px-6 lg:py-5 lg:px-8 w-full lg:text-xl shadow-lg transition-shadow duration-300 hover:shadow-xl"
          >
            Get Started
          </ShinyButton>
        </div>

        <Link
          href="/contact"
          className={cn(
            buttonVariants({ variant: "outline" }),
            "inline-flex font-normal rounded-full lg:text-xl w-fit py-3 px-6 lg:py-5 lg:px-8 h-auto"
          )}
        >
          Contact Sales
        </Link>
      </div>
    </section>
  )
}

export default CallToAction
