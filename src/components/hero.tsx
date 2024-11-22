import Image from "next/image"
import { ShinyButton } from "./shiny-button"

const Hero = () => {
  return (
    <section className="pb-14">
      <section className="flex flex-col-reverse md:flex-row overflow-hidden border-none bg-transparent shadow-none px-6 md:px-12 md:items-center gap-[3rem] sm:gap-[4.5rem] w-full py-12">
        <section className="flex flex-col md:w-[44%] gap-8 relative">
          <h1
            className="text-5xl leading-[52px] sm:text-[4.5rem] sm:leading-[4.5rem] font-san tracking-[-3.6px]  font-normal mt-3 mb-auto animate-fade-up"
            style={{ animationDelay: "0.20s", animationFillMode: "both" }}
          >
            Transform your financial future with Widdie
          </h1>

          <p
            className="text-lg sm:text-[1.25rem] sm:!leading-7 font-san font-light text-primary/80 animate-fade-up"
            style={{ animationDelay: "0.30s", animationFillMode: "both" }}
          >
            From basic portfolio management to institutional solutions, we're
            building the future of digital asset investing with clarity and
            professionalism.
          </p>

          <div
            className="flex animate-fade-up font-san"
            style={{ animationDelay: "0.40s", animationFillMode: "both" }}
          >
            <div className="w-auto max-w-80">
              <ShinyButton
                href="/signup"
                className="relative rounded-full z-10 h-14 w-full text-base shadow-lg transition-shadow duration-300 hover:shadow-xl"
              >
                Get Started
              </ShinyButton>
            </div>
          </div>
        </section>

        <div
          className="flex justify-end animate-fade-up m-auto max-h-[550px] md:w-[50%]"
          style={{ animationDelay: "0.10s", animationFillMode: "both" }}
        >
          <Image
            alt="Hero Image"
            className="rounded-[2rem] sm:rounded-[4.5rem] object-cover w-full"
            height={900}
            width={900}
            quality={100}
            src="/hero-img.webp"
          />
        </div>
      </section>

      <p
        className="text-[1.5rem] sm:text-[2rem] text-center !leading-7 font-san font-light text-primary animate-fade-up h-11 my-8"
        style={{ animationDelay: "0.30s", animationFillMode: "both" }}
      >
        Trusted by 200+ customers
      </p>
    </section>
  )
}
export default Hero
