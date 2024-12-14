import { Heading } from "@/components/heading"
import { CallToAction } from "@/components/call-to-action"
import { Separator } from "@/components/ui/separator"

export default function Component() {
  return (
    <div className="container mx-auto px-6 md:px-12 py-12">
      {/* Header Section */}
      <div className="mx-auto max-w-2xl sm:text-center mb-16">
        <Heading className="text-center text-5xl leading-[52px] sm:text-[4.5rem] sm:leading-[4.5rem] font-san tracking-[-3.6px] font-normal">
          Sinphox is for business builders
        </Heading>
        <p className="mt-6 text-lg sm:text-[1.25rem] !leading-7 font-san font-light text-gray-600 max-w-prose text-center text-pretty">
          Operating since 2012, Elitemax, Real Estate, Agro-real Estate And
          Renewable Energy Investment Company is proud to provide a full range
          of investments, real estate, property services in local communities
          and international networks.
        </p>
      </div>

      {/* Image Gallery */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-24">
        <div className="rounded-[2rem] overflow-hidden">
          <img
            src="https://cdn.prod.website-files.com/6690dcd3e753f85e1e57fad4/66c4b2050031ff08a6580e62_microsoft-365-1MeZCPon3vk-unsplash-p-800.webp"
            alt="Person working at computer"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="rounded-[2rem] overflow-hidden">
          <img
            src="https://cdn.prod.website-files.com/6690dcd3e753f85e1e57fad4/66c4b20524cdf9e1b36769ce_blackcreek-corporate-kDCFzh7DxG0-unsplash-p-800.webp"
            alt="Two people collaborating"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="rounded-[2rem] overflow-hidden">
          <img
            src="https://cdn.prod.website-files.com/6690dcd3e753f85e1e57fad4/66c4b20515566dc58259c951_blackcreek-corporate-8lxI2QBoFEM-unsplash-p-800.webp"
            alt="Team meeting in sunlit room"
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Redirecting the wave of success towards you Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 my-24">
        <h2
          className="text-[40px] leading-[52px] font-san tracking-[-3.6px]  font-normal mt-3 mb-auto animate-fade-up max-w-[500px]"
          style={{ animationDelay: "0.20s", animationFillMode: "both" }}
        >
          Redirecting the wave of success towards you
        </h2>
        <div className="space-y-6 col-span-2">
          <p
            className="text-lg sm:text-[1.25rem] sm:!leading-8 font-san font-light text-primary/80 animate-fade-up"
            style={{ animationDelay: "0.30s", animationFillMode: "both" }}
          >
            Elitemax Company has been helping investors grow financially since
            2012. We provide a full range of trading, stocks, CFD Tradings,
            property investments and real estate services both locally and
            internationally, and our award-winning team of experts are amongst
            the best in the field.
          </p>
          <p
            className="text-lg sm:text-[1.25rem] sm:!leading-8 font-san font-light text-primary/80 animate-fade-up"
            style={{ animationDelay: "0.30s", animationFillMode: "both" }}
          >
            Whether you are looking for the right real estate professional to
            assist you in achieving the best possible results, or looking to
            making profits from our distinguish advance AI investment
            technology, your investment success starts with us.
          </p>
        </div>
      </div>

      <Separator />
      {/* Incredible Benefit of Project Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 my-24">
        <h2
          className="text-[40px] leading-[52px] font-san tracking-[-3.6px]  font-normal mt-3 mb-auto animate-fade-up max-w-[500px]"
          style={{ animationDelay: "0.20s", animationFillMode: "both" }}
        >
          Incredible Benefit of Project
        </h2>
        <div className="space-y-6 col-span-2">
          <p
            className="text-lg sm:text-[1.25rem] sm:!leading-8 font-san font-light text-primary/80 animate-fade-up"
            style={{ animationDelay: "0.30s", animationFillMode: "both" }}
          >
            Whilst the proud legacy of Elitemax Company goes way back to 2012,
            our focus is firmly on the future and continuing to offer our
            investors with the highest levels of ceaseless professional
            services, while creating the best possible profits. If we are
            managing your investments, we will provide you with all the
            expertise you need, and more. Unlocking your financial potential
            while you invest with confidence at Elitemax Company. Invest Wisely,
            Thrive Financially. Elitemax Company your partner in prosperity!
          </p>
          <p
            className="text-lg sm:text-[1.25rem] sm:!leading-8 font-san font-light text-primary/80 animate-fade-up"
            style={{ animationDelay: "0.30s", animationFillMode: "both" }}
          >
            Our global presence gives us the benefits of a wide referral and
            marketing network as well as the expertise of local professionals
            who have a deep knowledge of the areas where they live and work.
          </p>
        </div>
      </div>

      <Separator />
      {/* Experts who Work on Project Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 my-24">
        <h2
          className="text-[40px] leading-[52px] font-san tracking-[-3.6px]  font-normal mt-3 mb-auto animate-fade-up max-w-[500px]"
          style={{ animationDelay: "0.20s", animationFillMode: "both" }}
        >
          Experts who Work on Project
        </h2>
        <div className="space-y-6 col-span-2">
          <p
            className="text-lg sm:text-[1.25rem] sm:!leading-8 font-san font-light text-primary/80 animate-fade-up"
            style={{ animationDelay: "0.30s", animationFillMode: "both" }}
          >
            By working collaboratively with our clients, we can share
            information and ideas, and develop strong relationships that drive
            results today and in the future. Time and time again, happy clients
            tell their friends about us and stay loyal for successive investment
            transactions. In fact, more than 94% of investors always recommend
            Elitemax. That's how we benchmark our success.
          </p>
          <p
            className="text-lg sm:text-[1.25rem] sm:!leading-8 font-san font-light text-primary/80 animate-fade-up"
            style={{ animationDelay: "0.30s", animationFillMode: "both" }}
          >
            By keeping our focus on doing the right thing by every investor, our
            success - and our investors' success - will continue to bring
            results. Our award-winning brand, offices and Elitemax Company team
            of experts are proud to be continuously recognised for our
            commitment to providing the finest experience in investments
            strategies.
          </p>
        </div>
      </div>

      <CallToAction />
    </div>
  )
}
