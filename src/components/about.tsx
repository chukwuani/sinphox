import Image from "next/image"
import Link from "next/link"

import { buttonVariants } from "./ui/button"
import { cn } from "@/utils"

const About = () => {
  return (
    <section className="pb-14 flex flex-col-reverse md:flex-row overflow-hidden border-none bg-transparent shadow-none px-6 md:px-12 md:items-center gap-[3rem] sm:gap-[4.5rem] w-full py-12">
      <section className="flex flex-col md:w-[44%] gap-8 relative">
        <h1
          className="text-5xl leading-[52px] font-san tracking-[-3.6px]  font-normal mt-3 mb-auto animate-fade-up max-w-[500px]"
          style={{ animationDelay: "0.20s", animationFillMode: "both" }}
        >
          Redefining the Cloud, Together
        </h1>

        <p
          className="text-lg sm:text-[1.25rem] sm:!leading-8 font-san font-light text-muted-foreground animate-fade-up"
          style={{ animationDelay: "0.30s", animationFillMode: "both" }}
        >
          We are committed to empowering our customers with the tools they need
          to scale and succeed in today's digital landscape by offering
          high-quality, cost-effective solutions that don't compromise on
          performance or security.
        </p>

        <div
          className="flex animate-fade-up font-san"
          style={{ animationDelay: "0.40s", animationFillMode: "both" }}
        >
          <div className="w-auto max-w-80">
            <Link
              href="/about"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "relative rounded-full z-10 h-14 text-base"
              )}
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>

      <div
        className="flex justify-end animate-fade-up m-auto md:w-[50%]"
        style={{ animationDelay: "0.10s", animationFillMode: "both" }}
      >
        <Image
          alt="Hero Image"
          className="rounded-[2rem] sm:rounded-[4.5rem] object-cover w-full"
          height={900}
          width={900}
          quality={100}
          src="/about-img.webp"
        />
      </div>
    </section>
  )
}

export default About
