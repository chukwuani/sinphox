"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"

import { Button } from "./ui/button"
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
          <h2 className="text-primary text-center text-3xl font-normal tracking-tighter md:text-[52px] md:leading-[60px] font-san">
            Join the 200+ customers transforming their finances with Widdie.
          </h2>

          {/* <p className="text-center text-xl tracking-tight text-primary/80 mt-5 font-san">
            Celebrate the joy of accomplishment with an app designed to track
            your progress and motivate your efforts.
          </p> */}

          <motion.img
            src={"/star.png"}
            alt="Star Image"
            width={360}
            className="absolute -left-[350px] -top-[137px]"
            style={{ translateY }}
          />
          <motion.img
            src={"/spring.png"}
            alt="Spring Image"
            width={360}
            className="absolute -right-[331px] -top-[19px]"
            style={{ translateY }}
          />
        </div>

        {/* <div className="mt-10 flex justify-center items-center gap-4">
          <div className="w-auto max-w-80">
            <ShinyButton
              href="/signup"
              className="relative rounded-full z-10 h-14 w-full text-base shadow-lg transition-shadow duration-300 hover:shadow-xl"
            >
              Get Started
            </ShinyButton>
          </div>

          <Button
            variant="outline"
            className="h-14 inline-flex text-lg font-normal rounded-full"
          >
            Log in
          </Button>
        </div> */}
      </div>
    </section>
  )
}
