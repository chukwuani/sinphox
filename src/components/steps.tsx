import Image from "next/image"

export default function Steps() {
  const features = [
    {
      id: "01",
      title: "Easy and Fast Deposits",
      description:
        "Deposit your preferred cryptocurrency with ease, and start earning returns right away, without complicated steps.",
      imgSrc: "/cash.svg",
    },
    {
      id: "02",
      title: "Regular Reporting",
      description:
        "Watch your investment grow each week with reliable, high-yield returns, offering you steady passive income",
      imgSrc: "/ref.svg",
    },
    {
      id: "03",
      title: "Grow your financial future!",
      description:
        "Whether you're new to crypto or an experienced investor, our platform simplifies the process, making it accessible for everyone.",
      imgSrc: "/income.svg",
    },
  ]

  return (
    <section className="flex flex-col gap-[72px] p-6 md:p-12" id="about">
      <h2 className="font-san text-5xl font-normal max-w-[450px] tracking-[-2px]">
        How customers earn from Widdie
      </h2>

      <ul className="flex flex-col md:flex-row w-auto gap-[4.5rem]">
        {features.map((feature, index) => (
          <li className="flex flex-col gap-8" key={feature.id}>
            <Image
              alt="Hero Image"
              className="rounded-full object-cover size-[80px]"
              height={900}
              width={900}
              quality={100}
              src={feature.imgSrc}
            />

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
