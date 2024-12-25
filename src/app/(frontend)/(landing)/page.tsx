"use client"

import Hero from "@/components/hero"
import Steps from "@/components/steps"
import { CallToAction } from "@/components/call-to-action"
import WhyChooseUs from "@/components/why-choose-us"
import Review from "@/components/review"
import About from "@/components/about"

const Page = () => {
  return (
    <>
      <Hero />

      <Steps />

      <About />
      <WhyChooseUs />

      <Review />

      <section className="py-24 px-6 sm:px-12">
        <CallToAction />
      </section>
    </>
  )
}

export default Page
