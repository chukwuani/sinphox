"use client"

import { Heading } from "@/components/heading"
import { Icons } from "@/components/icons"
import { MaxWidthWrapper } from "@/components/max-width-wrapper"
import { Button } from "@/components/ui/button"
import { client } from "@/lib/client"
import { motion } from "framer-motion"
import { useUser } from "@clerk/nextjs"
import { useMutation } from "@tanstack/react-query"
import { useRouter } from "next/navigation"
import { PRICING_TIERS } from "@/config"
import { cn } from "@/utils"

const Page = () => {
  const { user } = useUser()
  const router = useRouter()

  const INCLUDED_FEATURES = [
    "10.000 real-time events per month",
    "10 event categories",
    "Advanced analytics and insights",
    "Priority support",
    "Priority support",
  ]

  const { mutate: createCheckoutSession } = useMutation({
    mutationFn: async () => {
      const res = await client.payment.createCheckoutSession.$post()
      return await res.json()
    },
    onSuccess: ({ url }) => {
      if (url) router.push(url)
    },
  })

  const handleGetAccess = () => {
    if (user) {
      createCheckoutSession()
    } else {
      router.push("/sign-in?intent=upgrade")
    }
  }

  return (
    <div className="font-san py-12">
      <MaxWidthWrapper className="px-6 md:px-12">
        <div className="mx-auto max-w-2xl sm:text-center">
          <Heading className="text-center text-5xl leading-[52px] sm:text-[4.5rem] sm:leading-[4.5rem] font-san tracking-[-3.6px]  font-normal">
            Choose Your Investment Journey
          </Heading>
          <p className="mt-6 text-lg sm:text-[1.25rem] !leading-7 font-san font-light text-gray-600 max-w-prose text-center text-pretty">
            Widdie offers flexible pricing plans that streamline your finances
            and maximize profit, so you can focus on growing your finance.
          </p>
        </div>

        {PRICING_TIERS.map((tier, index) => (
          <div
            key={index}
            className={cn(
              "bg-white mx-auto mt-16 max-w-2xl rounded-3xl ring-1 ring-gray-200 sm:mt-20 lg:mx-0 lg:flex lg:max-w-none",
              tier.popular && "ring-brand-700"
            )}
          >
            <div className="p-8 sm:p-10 lg:flex-auto">
              <h3 className="font-san text-3xl font-semibold tracking-tight text-gray-900">
                {tier.title}
              </h3>

              <div className="mt-6 flex items-center gap-x-4">
                <h4 className="flex-none text-sm font-semibold leading-6 text-brand-600">
                  What's included
                </h4>
                <div className="h-px flex-auto bg-gray-100" />
              </div>

              <ul className="mt-8 grid grid-cols-1 gap-4 text-sm/6 text-gray-600 sm:grid-cols-2 sm:gap-6">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex gap-3">
                    <Icons.check fill="#3659B1" className="size-5" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="-mt-2 p-2 lg:mt-0 lg:w-full lg:max-w-md lg:flex-shrink-0">
              <div className="rounded-2xl bg-gray-50 py-8 text-center ring-1 ring-inset ring-gray-900/5 lg:flex lg:flex-col lg:justify-center">
                <div className="mx-auto max-w-xs py-8">
                  <p className="text-base font-semibold text-gray-600">
                    {tier.description}
                  </p>
                  <p className="mt-6 flex items-baseline justify-center gap-x-2">
                    <span className="text-5xl font-bold tracking-tight text-gray-900">
                      {tier.weeklyROI + "%"}
                    </span>
                    <span className="text-sm font-semibold leading-6 tracking-wide text-gray-600">
                      WEEKLY
                    </span>
                  </p>

                  <Button onClick={handleGetAccess} className="mt-6 px-20">
                    {tier.buttonText}
                  </Button>
                  <p className="mt-6 text-xs leading-5 text-gray-600">
                    Secure payment. Start monitoring in minutes.
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </MaxWidthWrapper>
    </div>
  )
}

export default Page
