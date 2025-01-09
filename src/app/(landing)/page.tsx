"use client"

import Hero from "@/components/hero"
import Products from "@/components/products"
import WhyChooseUs from "@/components/why-choose-us"
import CallToAction from "@/components/call-to-action"
import About from "@/components/about"

const Page = () => {
  return (
    <>
      <Hero />

      <Products />

      <About />

      <section className="p-6 md:p-12">
        <WhyChooseUs />
      </section>

      <section className="py-24 px-6 sm:px-12">
        <CallToAction />
      </section>
    </>
  )
}

export default Page
