import Image from "next/image"
import { Icons } from "./icons"
import { ShieldCheck } from "lucide-react"

export default function WhyChooseUs() {
  const features = [
    {
      id: "01",
      title: "Affordability",
      description:
        "We believe in providing cost-effective solutions. Enjoy competitive prices without compromising quality.",
      icon: Icons.cash,
    },
    {
      id: "02",
      title: "Reliability",
      description:
        "Trust is the foundation of our services. Experience unparalleled uptime and top-notch security for your online assets.",
      icon: ShieldCheck,
    },
    {
      id: "03",
      title: "24/7 Customer support",
      description:
        "Need assistance? Our customer support, available around the clock, is as reliable as Godaddy.com's renowned support team.",
      icon: Icons.support,
    },
  ]

  return (
    <section className="flex flex-col gap-[72px] p-6 md:p-12" id="about">
      <h2 className="font-san text-5xl font-normal max-w-[450px] tracking-[-2px]">
        Why Choose US?
      </h2>

      <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 w-auto gap-[4.5rem]">
        {features.map((feature) => (
          <li className="flex flex-col gap-8" key={feature.id}>
            <feature.icon color="#007D2E" size={60} />

            <section className="flex flex-col gap-5 font-san max-w-[500px]">
              <h3 className="text-2xl font-normal">{feature.title}</h3>

              <p className="text-lg text-primary/60 font-normal">
                {feature.description}
              </p>
            </section>
          </li>
        ))}
      </ul>
    </section>
  )
}
