import { Metadata } from "next"

import { Heading } from "@/components/heading"
import { MaxWidthWrapper } from "@/components/max-width-wrapper"
import PricingCard from "@/components/pricing-card"

import dynamic from "next/dynamic"

const DynamicComponentWithNoSSR = dynamic(
  () => import("@/components/pricing-card"),
  { ssr: false }
)

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL!),
  title: "Pricing",
}
const Page = () => {
  return (
    <div className="font-san py-12">
      <MaxWidthWrapper className="px-6 md:px-12">
        <div className="mx-auto max-w-2xl sm:text-center">
          <Heading className="text-center text-5xl leading-[52px] sm:text-[4.5rem] sm:leading-[4.5rem] font-san tracking-[-3.6px]  font-normal">
            Choose Your Cloud Journey
          </Heading>
          <p className="mt-6 text-lg sm:text-[1.25rem] !leading-7 font-san font-light text-muted-foreground max-w-prose text-center text-pretty">
            Sinphox provides enterprise-grade, globally accessible
            infrastructure at a fraction of the cost of major Big Tech cloud
            providers.
          </p>
        </div>

        <DynamicComponentWithNoSSR />
      </MaxWidthWrapper>
    </div>
  )
}

export default Page
