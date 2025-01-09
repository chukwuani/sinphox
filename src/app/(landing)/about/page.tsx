import { Metadata } from "next"

import { Heading } from "@/components/heading"
import CallToAction from "@/components/call-to-action"
import { Separator } from "@/components/ui/separator"

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL!),
  title: "About",
}

export default function Component() {
  return (
    <div className="container mx-auto px-6 md:px-12 py-12">
      {/* Header Section */}
      <div className="mx-auto max-w-2xl sm:text-center mb-16">
        <Heading className="text-center text-5xl leading-[52px] sm:text-[4.5rem] sm:leading-[4.5rem] font-san tracking-[-3.6px] font-normal">
          Sinphox is for business builders
        </Heading>
        <p className="mt-6 text-lg sm:text-[1.25rem] !leading-7 font-san font-light text-muted-foreground text-center text-pretty">
          We believe that cutting-edge cloud technology should be accessible to
          everyone—startups, small businesses, and enterprises alike.
        </p>
      </div>

      {/* Image Gallery */}
      <div className="grid grid-cols-1 mb-24">
        <div className="rounded-[2rem] overflow-hidden aspect-video">
          <img
            src="/about-img.webp"
            alt="Network Cables"
            className="w-full h-full object-cover aspect-video"
          />
        </div>
      </div>

      {/*Redefining the Cloud, Together Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 my-12">
        <h2
          className="text-[40px] leading-[52px] font-san tracking-[-3.6px] font-normal animate-fade-up max-w-[500px]"
          style={{ animationDelay: "0.20s", animationFillMode: "both" }}
        >
          Redefining the Cloud, Together
        </h2>
        <div className="space-y-6 col-span-2">
          <p
            className="text-lg sm:text-[1.25rem] sm:!leading-8 font-san font-light text-muted-foreground animate-fade-up"
            style={{ animationDelay: "0.30s", animationFillMode: "both" }}
          >
            Founded with the mission to deliver reliable, affordable, and secure
            cloud hosting solutions, we are committed to empowering our
            customers with the tools they need to scale and succeed in today's
            digital landscape by offering high-quality, cost-effective solutions
            that don't compromise on performance or security.
          </p>
          <p
            className="text-lg sm:text-[1.25rem] sm:!leading-8 font-san font-light text-muted-foreground animate-fade-up"
            style={{ animationDelay: "0.30s", animationFillMode: "both" }}
          >
            We aim to foster innovation by eliminating financial and technical
            barriers, enabling businesses of all sizes to access the power of
            the cloud. Through continuous innovation and exceptional customer
            service, we strive to create a seamless hosting experience tailored
            to your unique needs.
          </p>
        </div>
      </div>

      <Separator />
      {/*Who We Are and What Drives Us Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 my-12 mb-24">
        <h2
          className="text-[40px] leading-[52px] font-san tracking-[-3.6px]  font-normal animate-fade-up max-w-[500px]"
          style={{ animationDelay: "0.20s", animationFillMode: "both" }}
        >
          Who We Are and What Drives Us
        </h2>
        <div className="space-y-6 col-span-2">
          <p
            className="text-lg sm:text-[1.25rem] sm:!leading-8 font-san font-light text-muted-foreground animate-fade-up"
            style={{ animationDelay: "0.30s", animationFillMode: "both" }}
          >
            We envision a world where cloud hosting is universally accessible,
            dependable, and affordable. By bridging the gap between cutting-edge
            technology and cost efficiency, we aspire to be the go-to partner
            for businesses seeking to thrive in the digital age. With a
            relentless focus on reliability and affordability, our vision is to
            empower every business to unlock their full potential with the power
            of the cloud.
          </p>
        </div>
      </div>

      <section className="py-24">
        <CallToAction />
      </section>
    </div>
  )
}
