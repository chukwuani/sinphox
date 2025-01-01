import { MainNavItem } from "../types"

import { CloudCog } from "lucide-react"
import { Icons } from "./components/icons"

export enum PRODUCT_CATEGORIES {
  CLOUD = "web hosting",
  WORDPRESS = "wordpress",
  BARE = "bare metal",
  KUBERNETES = "kubernetes",
  CLOUDGPU = "cloud GPU",
  DATABASES = "databases",
}

export const PRODUCTS = [
  {
    title: "Virtual machines",
    description:
      "Sinphox VMs are simple, scalable virtual machines for all your web hosting and VPS hosting needs.",
    icon: CloudCog,
    href: "/products/cloud-compute",
  },
  {
    title: "Wordpress Hosting",
    description:
      "Get premium WordPress hosting features including one-click installations, free site migrations, automatic backups, CDN integration, and staging environments.",
    icon: Icons.wordpress,
    href: "/products/wordpress",
  },
  {
    title: "Bare metal",
    description:
      "Fully-managed dedicated server to get your app to market fast that's super simple to set up and cost-effective.",
    icon: Icons.bareMetal,
    href: "/products/bare-metal",
  },
  {
    title: "Kubernetes",
    description:
      "Kubernetes is a managed solution that is easy to scale and includes a 99.95% SLA and free control plane.",
    icon: Icons.kubernetes,
    href: "/products/kubernetes",
  },
  {
    title: "AI / ML",
    description:
      "Build, train, and deploy AI apps, and create AI agents with a suite of simple-to-use tools and GPU compute.",
    icon: Icons.ai,
    href: "/products/cloud-gpu",
  },
  {
    title: "Managed databases",
    description:
      "Managed MongoDB, Kafka, MySQL, PostgreSQL, and Caching let you focus on your apps while we update and scale your databases.",
    icon: Icons.database,
    href: "/products/managed-databases",
  },
]

export const PRICING_TIERS = [
  {
    title: "Cloud Compute",
    href: "/products/cloud-compute",
    description: "Easy-to-use, affordable VMs for many common workloads",
    category: PRODUCT_CATEGORIES.CLOUD,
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
    href: "/products/wordpress",
    description: "Everything you need to create your website.",
    category: PRODUCT_CATEGORIES.WORDPRESS,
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
    href: "/products/cloud-compute",
    description:
      "No noisy neighbors on these powerful VMs with built-in NVMe SSD.",
    category: PRODUCT_CATEGORIES.CLOUD,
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
    title: "Cloud Startup",
    href: "/products/cloud-compute",
    description: "Level up with more power and enhanced features.",
    category: PRODUCT_CATEGORIES.CLOUD,
    useCase:
      "For compute bound applications, these VMs provide proportionally more CPU, more RAM and more NVMe SSD.",
    price: 1000,
    buttonText: "Get Started",
    popular: false,
    inverse: true,
    free: false,
    features: [
      "16 vCPU",
      "128GB Memory",
      "Unlimited Bandwidth",
      "2560GB Storage",
    ],
  },
  {
    title: "Bare Metal",
    href: "/products/bare-metal",
    description: "Single-tenant dedicated servers",
    category: PRODUCT_CATEGORIES.BARE,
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

export const FREE_HOSTING = PRICING_TIERS.find((item) => item.free)

const SOCIAL_LINKS = {
  x: "https://twitter.com/Sinphox",
  instagram: "https://instagram.com/Sinphox",
  facebook: "https://facebook.com/Sinphox",
}

export type SiteConfig = typeof siteConfig
export type MainNav = typeof siteConfig.mainNav

export const siteConfig = {
  title: "Sinphox",
  description:
    "Enterprise-grade cloud hosting with 99.9% uptime, automatic scaling, affordability and 24/7 support. Deploy your applications with confidence.",
  url: "https://Sinphox.com",
  ogImage: "https://Sinphox.com/opengraph-image.png",
  links: SOCIAL_LINKS,
  mainNav: [
    {
      title: "Products",
      items: PRODUCTS.map((item) => ({ ...item, items: [] })),
    },
    {
      title: "Pricing",
      href: "/pricing",
      external: false,
      disabled: false,
    },
    {
      title: "About",
      href: "/about",
      external: false,
      disabled: false,
    },
  ] satisfies MainNavItem[],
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
