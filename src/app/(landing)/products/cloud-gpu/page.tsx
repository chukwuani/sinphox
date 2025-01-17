import { Metadata } from "next"
import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"
import ReserveForm from "@/components/reserve-form"
import { Badge } from "@/components/ui/badge"
import { Heading } from "@/components/heading"

import { cn } from "@/utils"
import { PRICING_TIERS, PRODUCT_CATEGORIES } from "@/config"

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL!),
  title: "Cloud GPU",
}

export default function Component() {
  const packages = PRICING_TIERS.filter(
    (item) => item.category === PRODUCT_CATEGORIES.CLOUDGPU
  ).map((item) => item.title)

  return (
    <div className="relative pointer-events-none">
      {/* Coming Soon Overlay */}
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm flex flex-col items-center justify-center space-y-4 z-20 p-6 lg:p-12">
        <Badge
          className="mb-4 rounded-full text-base py-[0.5rem] bg-brand-700 text-white"
          variant="default"
        >
          Coming Soon!
        </Badge>

        <div className="mx-auto max-w-2xl flex flex-col items-center justify-center sm:text-center mb-16">
          <Heading className="text-center text-5xl leading-[52px] sm:text-[4.5rem] sm:leading-[4.5rem] font-san tracking-[-3.6px] font-normal">
            Our New Training and Inference Clusters Platform
          </Heading>
          <p className="mt-6 text-lg sm:text-[1.25rem] !leading-7 font-san font-light text-muted-foreground text-center text-pretty max-w-[500px]">
            We're working hard to bring you the best AMD and NVIDIA GPUs for
            AI/ML, AR/VR, high-performance computing, VDI/CAD, and more. Stay
            tuned!
          </p>
        </div>
      </div>

      <div className="w-full bg-background p-6 lg:p-12 flex items-center justify-center relative overflow-hidden">
        <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-12 items-start z-10">
          <div className="space-y-12">
            <div className="space-y-6">
              <h1 className="text-5xl font-normal tracking-tight">
                Globally-Available Training and Inference Clusters
              </h1>
              <p className="mt-6 text-lg font-san font-light text-muted-foreground max-w-prose text-pretty">
                Sinphox offers global access to the latest AMD and NVIDIA GPUs
                for AI/ML, AR/VR, high-performance computing, VDI/CAD, and more,
                available on demand either as virtual machines or bare metal.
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

          {/* <ReserveForm productName="Cloud GPU" packages={packages} /> */}
        </div>

        <svg
          width="450"
          height="450"
          viewBox="0 0 45 45"
          className="absolute right-0 scale-150 rotate-[30deg] opacity-10 lg:opacity-50"
          fill="green"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g clip-path="url(#a)" fill="green">
            <path d="M45 22.499c0 12.405-10.093 22.499-22.499 22.499S0 34.904 0 22.498C0 10.094 10.093 0 22.499 0s22.499 10.093 22.499 22.499zm-44.092 0c0 11.906 9.687 21.593 21.593 21.593S44.095 34.405 44.095 22.5 34.405.905 22.499.905.905 10.592.905 22.5z"></path>
            <path d="M35.253 22.499c0 9.576-7.79 17.369-17.37 17.369-9.578 0-17.368-7.79-17.368-17.37C.515 12.92 8.308 5.13 17.884 5.13s17.369 7.79 17.369 17.369m-33.833 0c0 9.076 7.384 16.463 16.464 16.463S34.347 31.578 34.347 22.5 26.963 6.038 17.884 6.038 1.42 13.422 1.42 22.498"></path>
            <path d="M24.756 22.499c0 6.587-5.359 11.947-11.946 11.947-6.588 0-11.95-5.36-11.95-11.947 0-6.588 5.36-11.947 11.947-11.947 6.588 0 11.947 5.36 11.947 11.947zm-22.99 0c0 6.088 4.953 11.041 11.041 11.041s11.041-4.953 11.041-11.04-4.953-11.041-11.04-11.041c-6.089 0-11.042 4.953-11.042 11.04"></path>
            <path d="M14.496 22.499a6.77 6.77 0 0 1-6.764 6.764c-3.73 0-6.766-3.034-6.766-6.764a6.77 6.77 0 0 1 6.764-6.764 6.77 6.77 0 0 1 6.764 6.764zm-12.625 0a5.865 5.865 0 0 0 5.859 5.858 5.865 5.865 0 0 0 5.858-5.858A5.865 5.865 0 0 0 7.73 16.64a5.865 5.865 0 0 0-5.86 5.86"></path>
          </g>
          <defs>
            <clipPath id="a">
              <path fill="#fff" d="M0 0h45v45H0z"></path>
            </clipPath>
          </defs>
        </svg>
      </div>
    </div>
  )
}
