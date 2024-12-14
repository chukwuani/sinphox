"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"

import { ShinyButton } from "./shiny-button"

export const CallToAction = () => {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  })

  const translateY = useTransform(scrollYProgress, [0, 1], [150, -150])

  return (
    <section ref={sectionRef}>
      <div className="container bg-brand-50 rounded-[2rem] py-16 px-6">
        <div className="mx-auto max-w-[600px] relative">
          <h2 className="text-primary text-center text-3xl font-normal tracking-tighter font-san">
            Reserve NVIDIA H100 at Vultr today. Clusters available for immediate
            deployment for large-scale AI and Machine Learning workloads.
          </h2>

          <motion.img
            src={"/abstract-1.png"}
            alt="abstract-1 Image"
            width={360}
            className="absolute -left-[400px] -top-[137px]"
            style={{ translateY }}
          />
          <motion.img
            src={"/abstract-2.png"}
            alt="abstract-2 Image"
            width={360}
            className="absolute -right-[400px] -top-[19px]"
            style={{ translateY }}
          />
        </div>

        <div className="mt-10 flex justify-center items-center gap-4">
          <div className="w-auto max-w-80">
            <ShinyButton
              href="/signup"
              className="relative rounded-full z-10 h-14 w-full text-base shadow-lg transition-shadow duration-300 hover:shadow-xl"
            >
              Reserve now
            </ShinyButton>
          </div>
        </div>
      </div>
    </section>
  )
}
