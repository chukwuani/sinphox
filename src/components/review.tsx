import Image from "next/image"
import { Button } from "./ui/button"

const Review = () => {
  return (
    <section className="pb-14 flex flex-col-reverse md:flex-row overflow-hidden border-none bg-transparent shadow-none px-6 md:px-12 md:items-center gap-[3rem] sm:gap-[4.5rem] w-full py-12">
      <section className="flex flex-col md:w-[70%] gap-5 relative">
        <h1
          className="text-3xl sm:text-4xl font-san tracking-[-2px]  font-normal mt-3 mb-auto animate-fade-up"
          style={{ animationDelay: "0.20s", animationFillMode: "both" }}
        >
          "Their hosting plans are affordable, reliable, and easy to use.
          Whenever I needed support, their customer service team was helpful. I
          recommend Sinphox to anyone looking for a reliable web hosting
          company"
        </h1>

        <p
          className="text-lg sm:text-[1.25rem] sm:!leading-8 font-san font-light text-primary/80 animate-fade-up"
          style={{ animationDelay: "0.30s", animationFillMode: "both" }}
        >
          Alex Johnson, Business Owner
        </p>
      </section>

      <div
        className="flex justify-end animate-fade-up m-auto md:w-[30%]"
        style={{ animationDelay: "0.10s", animationFillMode: "both" }}
      >
        <Image
          alt="Hero Image"
          className="rounded-[2rem] object-cover w-full h-full"
          height={900}
          width={900}
          quality={100}
          src="/user-1.png"
        />
      </div>
    </section>
  )
}

export default Review
