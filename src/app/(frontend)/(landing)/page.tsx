"use client"

import Hero from "@/components/hero"
import Pricing from "@/components/pricing"
import About from "@/components/about"
import Steps from "@/components/steps"
import { CallToAction } from "@/components/call-to-action"

const Page = () => {
  return (
    <>
      <Hero />

      <Steps />

      <About />

      <Pricing />

      <section className="py-24 px-6 sm:px-12">
        <CallToAction />
      </section>
    </>
  )
}

export default Page
