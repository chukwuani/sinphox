// 👇 constant value in all uppercase
export const FREE_QUOTA = {
  maxEventsPerMonth: 100,
  maxEventCategories: 3,
} as const

export const PRO_QUOTA = {
  maxEventsPerMonth: 1000,
  maxEventCategories: 10,
} as const

export const PRICING_TIERS = [
  {
    title: "Cloud Compute",
    description: "Easy-to-use, affordable VMs for many common workloads",
    useCase:
      "These virtual machines run atop shared vCPUs, and are suitable for many business and personal applications: low traffic websites, blogs, CMS, dev/test environments, small databases, and much more.",
    buttonText: "Get Started",
    popular: true,
    inverse: false,
    free: true,
    price: 0,
    features: ["1 vCPU", "4GB Memory", "Unlimited Bandwidth", "30GB Storage"],
  },
  {
    title: "Wordpress Premium",
    description: "Everything you need to create your website.",
    useCase: "",
    price: 8,
    buttonText: "Get Started",
    popular: false,
    inverse: true,
    free: false,
    features: [
      "100 websites",
      "Managed Hosting for WordPress",
      "~25 000 visits monthly",
      "100 GB SSD storage",
      "400 000 files and directories (inodes)",
      "Free domain",
      "Free pre-built templates",
      "Free automatic website migration",
      "Unlimited free SSL",
      "Free email",
      "Weekly backups",
      "WordPress vulnerabilities scanner",
      "Smart WordPress auto updates",
      "Standard WordPress acceleration",
      "Unlimited bandwidth",
    ],
  },
  {
    title: "Optimized Cloud Compute",
    description:
      "No noisy neighbors on these powerful VMs with built-in NVMe SSD.",
    useCase:
      "These virtual machines run atop fully dedicated, new generation AMD EPYC vCPUs. Dedicated vCPUs ensure that these machines deliver the fast, consistent performance that many business applications require.",
    price: 25,
    buttonText: "Get Started",
    popular: false,
    inverse: true,
    free: false,
    features: ["4 vCPU", "16GB Memory", "Unlimited Bandwidth", "80GB Storage"],
  },
  {
    title: "Bare Metal",
    description: "Single-tenant dedicated servers",
    useCase:
      "Bare Metal provides direct access to the full power of the physical hardware, without a virtualization layer. Bare Metal servers are always single-tenant, which means that only you have access to the resources of your server. Good for GenAI Workloads and HPC Applications",
    price: 700,
    buttonText: "Get Started",
    popular: false,
    inverse: true,
    free: false,
    features: [
      "8 x AMD Instinct™ MI300X 192 GB",
      "2 x 960 GB NVMe",
      "8 x 3.84 TB NVMe",
      "2 x AMD EPYC 9534",
      "128 cores / 256 threads @ 2.45 GHz",
      "2 TB RAM",
      "15 TB Bandwidth",
      "100 Gbps Network",
    ],
  },
]

export type SiteConfig = typeof siteConfig
export type MainNav = typeof siteConfig.mainNav

const links = {
  x: "https://twitter.com/Sinphox",
  instagram: "https://instagram.com/Sinphox",
  facebook: "https://facebook.com/Sinphox",
}

export const siteConfig = {
  title: "Sinphox",
  description:
    "Afia 99.3FM, Enugu. Your Number One Voice Of Enterprise! Discover the latest music tracks, explore captivating podcasts, or tune in to radio shows.",
  url: "https://Sinphox.com",
  ogImage: "https://Sinphox.com/opengraph-image.jpg",
  links,
  mainNav: [
    {
      title: "Products",
      href: "/products",
      external: false,
      disabled: false,
    },
    {
      title: "Pricing",
      href: "/pricing",
      external: false,
      disabled: false,
    },
    {
      title: "Contact",
      href: "/contact",
      external: false,
      disabled: false,
    },
    {
      title: "About",
      href: "/about",
      external: false,
      disabled: false,
    },
  ],
  footerNav: [
    {
      title: "Explore",
      items: [
        {
          title: "Home",
          href: "/",
          external: false,
        },
        {
          title: "Pricing",
          href: "/pricing",
          external: false,
        },
        {
          title: "Products",
          href: "/products",
          external: false,
        },
      ],
    },
    {
      title: "Help",
      items: [
        {
          title: "About",
          href: "/about",
          external: false,
        },
        {
          title: "Terms",
          href: "/terms",
          external: false,
        },
        {
          title: "Privacy Policy",
          href: "/privacy",
          external: false,
        },
      ],
    },
    {
      title: "Contact",
      items: [
        {
          title: "support@sinphox.cloud",
          href: "mailto:support@sinphox.cloud",
          external: true,
        },
        {
          title: "Contact Sales",
          href: "/contact",
          external: false,
        },
      ],
    },
  ],
}
