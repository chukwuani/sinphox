import { Metadata } from "next"

import { Heading } from "@/components/heading"
import Image from "next/image"

import Link from "next/link"
import { PRODUCT_CATEGORIES, PRODUCTS } from "@/config"

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL!),
  title: "Products",
}

export default function Component() {
  const iaasCategories = [PRODUCT_CATEGORIES.CLOUD, PRODUCT_CATEGORIES.BARE]
  return (
    <div className="container mx-auto px-6 md:px-12 py-12">
      {/* Header Section */}
      <div className="mx-auto max-w-2xl sm:text-center mb-16">
        <Heading className="text-center text-5xl leading-[52px] sm:text-[4.5rem] sm:leading-[4.5rem] font-san tracking-[-3.6px] font-normal">
          Enterprise-Grade Cloud Solutions for Every Need
        </Heading>
        <p className="mt-6 text-lg sm:text-[1.25rem] !leading-7 font-san font-light text-muted-foreground text-center text-pretty">
          Sinphox Cloud Compute provides developers and businesses with
          easy-to-deploy, scalable, globally available compute power for every
          workload and budget.
        </p>
      </div>

      {/* Image Gallery */}
      <div className="grid grid-cols-1 mb-24">
        <div className="rounded-[2rem] max-w-3xl overflow-hidden aspect-square mx-auto">
          <Image
            src="/sinphox-product.jpg"
            alt="Products Explanation"
            width={700}
            height={700}
            className="w-full h-full aspect-square"
            quality={100}
          />
        </div>
      </div>

      {/* IAAS */}
      <section className="flex flex-col gap-[72px] mb-24">
        <section className="flex flex-col gap-10">
          <h2 className="font-san text-5xl font-normal max-w-[450px] tracking-[-2px]">
            Infrastructure as a Service (IaaS)
          </h2>

          {/* <p
            className="max-w-[600px] text-lg sm:text-[1.25rem] sm:!leading-8 font-san font-light text-muted-foreground animate-fade-up"
            style={{ animationDelay: "0.30s", animationFillMode: "both" }}
          >
            Take control of your infrastructure with our comprehensive IaaS
            solutions. From virtual machines to bare metal servers, we provide
            the robust foundation your business needs to thrive.
          </p> */}
        </section>

        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 w-auto gap-[4.5rem]">
          {PRODUCTS.filter((product) =>
            iaasCategories.includes(product.category)
          ).map((product) => (
            <li className="flex flex-col gap-8" key={product.title}>
              <product.icon color="#007D2E" size={60} />

              <section className="flex flex-col gap-5 font-san max-w-[500px]">
                <h3 className="text-2xl font-normal">{product.title}</h3>

                <p className="text-lg text-muted-foreground font-light">
                  {product.description}
                </p>

                <Link
                  href={product.href}
                  className="underline underline-offset-2 text-lg text-muted-foreground font-light"
                >
                  Learn more
                </Link>
              </section>
            </li>
          ))}
        </ul>
      </section>

      {/* PAAS */}
      <section className="flex flex-col gap-[72px] mb-24">
        <section className="flex flex-col gap-10">
          <h2 className="font-san text-5xl font-normal max-w-[450px] tracking-[-2px]">
            Platform as a Service (PaaS)
          </h2>

          {/* <p
            className="max-w-[600px] text-lg sm:text-[1.25rem] sm:!leading-8 font-san font-light text-muted-foreground animate-fade-up"
            style={{ animationDelay: "0.30s", animationFillMode: "both" }}
          >
            Focus on building great applications while we handle the
            infrastructure. Our PaaS solutions streamline your development
            process and reduce time-to-market.
          </p> */}
        </section>

        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 w-auto gap-[4.5rem]">
          {PRODUCTS.filter(
            (product) => !iaasCategories.includes(product.category)
          ).map((product) => (
            <li className="flex flex-col gap-8" key={product.title}>
              <product.icon color="#007D2E" size={60} />

              <section className="flex flex-col gap-5 font-san max-w-[500px]">
                <h3 className="text-2xl font-normal">{product.title}</h3>

                <p className="text-lg text-muted-foreground font-light">
                  {product.description}
                </p>

                <Link
                  href={product.href}
                  className="underline underline-offset-2 text-lg text-muted-foreground font-light"
                >
                  Learn more
                </Link>
              </section>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
