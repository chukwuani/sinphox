import Image from "next/image"
import { Icons } from "./icons"
import { CloudCog } from "lucide-react"
import Link from "next/link"

export default function Steps() {
  const features = [
    {
      id: "01",
      title: "Virtual machines",
      description:
        "Sinphox VMs are simple, scalable virtual machines for all your web hosting and VPS hosting needs.",
      icon: CloudCog,
    },
    {
      id: "02",
      title: "Bare metal",
      description:
        "Fully-managed dedicated server to get your app to market fast that's super simple to set up and cost-effective.",
      icon: Icons.bareMetal,
    },
    {
      id: "03",
      title: "Kubernetes",
      description:
        "Kubernetes is a managed solution that is easy to scale and includes a 99.95% SLA and free control plane.",
      icon: Icons.kubernetes,
    },
    {
      id: "04",
      title: "AI / ML",
      description:
        "Build, train, and deploy AI apps, and create AI agents with a suite of simple-to-use tools and GPU compute.",
      icon: Icons.ai,
    },
    {
      id: "05",
      title: "Managed databases",
      description:
        "Managed MongoDB, Kafka, MySQL, PostgreSQL, and Caching let you focus on your apps while we update and scale your databases.",
      icon: Icons.database,
    },
    {
      id: "06",
      title: "Storage",
      description:
        "Object storage and Volumes block storage are business-ready storage solutions.",
      icon: Icons.storage,
    },
  ]

  return (
    <section className="flex flex-col gap-[72px] p-6 md:p-12" id="about">
      <h2 className="font-san text-5xl font-normal max-w-[450px] tracking-[-2px]">
        A cloud for your entire journey
      </h2>

      <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 w-auto gap-[4.5rem]">
        {features.map((feature) => (
          <li className="flex flex-col gap-8" key={feature.id}>
            <feature.icon color="#007D2E" size={60} />

            <section className="flex flex-col gap-5 font-san max-w-[500px]">
              <h3 className="text-2xl font-normal">{feature.title}</h3>

              <p className="text-lg text-gray-600 font-normal">
                {feature.description}
              </p>

              <Link
                href="/products"
                className="underline underline-offset-2 text-lg text-gray-600"
              >
                Learn more
              </Link>
            </section>
          </li>
        ))}
      </ul>
    </section>
  )
}
