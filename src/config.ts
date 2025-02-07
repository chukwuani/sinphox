import { MainNavItem } from "../types"

import { CloudCog } from "lucide-react"
import { Icons } from "./components/icons"

type BaseTierFeatures = {
  title: string
  headline: string
  href: string
  buttonText: string
  popular: boolean
  inverse: boolean
  free: boolean
  price: number
  features: string[]
}

type ProductCategory = {
  id: string
  name: string
}

// For categories with direct pricing tiers
type DirectPricingCategory = {
  type: "direct"
  category: ProductCategory
  description?: string
  tiers: BaseTierFeatures[]
}

// For grouped pricing tiers
type PricingGroup = {
  name: string
  description?: string
  tiers: BaseTierFeatures[]
}

// For categories with grouped pricing tiers
type GroupedPricingCategory = {
  type: "grouped"
  category: ProductCategory
  description: string
  groups: PricingGroup[]
}

// Union type for a single category
type PricingCategory = DirectPricingCategory | GroupedPricingCategory

// Array type for all pricing categories
type PricingCategories = PricingCategory[]

export enum PRODUCT_CATEGORIES {
  CLOUD = "cloud compute",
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
    category: PRODUCT_CATEGORIES.CLOUD,
  },
  {
    title: "Wordpress Hosting",
    description:
      "Get premium WordPress hosting features including one-click installations, free site migrations, automatic backups, CDN integration, and staging environments.",
    icon: Icons.wordpress,
    href: "/products/wordpress",
    category: PRODUCT_CATEGORIES.WORDPRESS,
  },
  {
    title: "Bare metal",
    description:
      "Fully-managed dedicated server to get your app to market fast that's super simple to set up and cost-effective.",
    icon: Icons.bareMetal,
    href: "/products/bare-metal",
    category: PRODUCT_CATEGORIES.BARE,
  },
  {
    title: "AI / ML",
    description:
      "Build, train, and deploy AI apps, and create AI agents with a suite of simple-to-use tools and GPU compute.",
    icon: Icons.ai,
    href: "/products/cloud-gpu",
    category: PRODUCT_CATEGORIES.CLOUDGPU,
  },
  {
    title: "Managed databases",
    description:
      "Managed PostgreSQL database let you focus on your apps while we update and scale your databases.",
    icon: Icons.database,
    href: "/products/databases",
    category: PRODUCT_CATEGORIES.DATABASES,
  },
]

export const PRICING_TIERS = [
  {
    title: "Regular Compute",
    href: "/products/cloud-compute",
    headline: "Easy-to-use, affordable VMs for many common workloads",
    category: PRODUCT_CATEGORIES.CLOUD,
    description:
      "These virtual machines run atop shared vCPUs, and are suitable for many business and personal applications: low traffic websites, blogs, CMS, dev/test environments, small databases, and much more.",
    buttonText: "Get Started",
    popular: true,
    inverse: false,
    free: true,
    price: 0,
    features: ["1 vCPU", "512MiB Memory", "500GiB Bandwidth", "10GB Storage"],
  },
  {
    title: "Optimized Compute",
    href: "/products/cloud-compute",
    headline:
      "No noisy neighbors on these powerful VMs with built-in NVMe SSD.",
    category: PRODUCT_CATEGORIES.CLOUD,
    description:
      "These virtual machines run atop fully dedicated, new generation AMD EPYC vCPUs. Dedicated vCPUs ensure that these machines deliver the fast, consistent performance that many business applications require.",
    price: 18,
    buttonText: "Get Started",
    popular: false,
    inverse: true,
    free: false,
    features: ["2 vCPUs", "2GiB Memory", "3000GiB Bandwidth", "60GB Storage"],
  },
  {
    title: "High Performance Compute",
    href: "/products/cloud-compute",
    headline: "Level up with more power and enhanced features.",
    category: PRODUCT_CATEGORIES.CLOUD,
    description:
      "For compute bound applications, these VMs provide proportionally more CPU, more RAM and more NVMe SSD.",
    price: 48,
    buttonText: "Get Started",
    popular: false,
    inverse: true,
    free: false,
    features: ["4 vCPUs", "8GiB Memory", "5000GiB Bandwidth", "160GiB Storage"],
  },

  {
    title: "Starter GPU",
    href: "/products/cloud-gpu",
    headline: "Accelerated Computing for Development and Testing",
    category: PRODUCT_CATEGORIES.CLOUDGPU,
    description:
      "Our Performance GPU package delivers reliable GPU computing power for development teams and small-scale AI/ML workloads, offering a perfect balance of performance and cost-effectiveness. Ideal for: AI/ML development, model training, rendering projects, and computational workloads.",
    buttonText: "Get Started",
    popular: false,
    inverse: false,
    free: false,
    price: 700,
    features: [
      "Single NVIDIA RTX 4090 with 24GB GDDR6X",
      "AMD Ryzen 9 7950X (16 cores/32 threads)",
      "64GB DDR5 RAM",
      "2 x 2TB NVMe SSD in RAID 1",
      "1Gbps Dedicated Network Port",
      "10TB Monthly Bandwidth",
      "Basic DDoS Protection",
      "Basic monitoring and alerts",
      "Daily backups",
      "99.9% Uptime guarantee",
      "Standard support",
      "Basic server management",
      "CUDA and PyTorch pre-installed",
      "Docker support",
    ],
  },
  {
    title: "Professional GPU",
    href: "/products/cloud-gpu",
    headline: "High-Performance Computing for Production Workloads",
    category: PRODUCT_CATEGORIES.CLOUDGPU,
    description:
      "Our Professional GPU solution delivers substantial computing power for organizations requiring reliable GPU performance for production environments and intensive computational tasks. Ideal for: Production AI/ML workloads, large-scale data processing, high-performance computing, and professional rendering.",
    buttonText: "Get Started",
    popular: false,
    inverse: false,
    free: false,
    price: 1200,
    features: [
      "2 x NVIDIA RTX 4090 with 24GB GDDR6X each",
      "AMD EPYC 7763 (64 cores/128 threads)",
      "256GB DDR4 ECC RAM",
      "2 x 3.84TB NVMe SSD in RAID 1",
      "2 x 4TB SATA SSD in RAID 1",
      "Dual 5Gbps Network Ports",
      "25TB Monthly Bandwidth",
      "DDoS Protection up to 10Gbps",
      "Advanced monitoring with custom alerts",
      "Hourly backups with 30-day retention",
      "99.95% Uptime guarantee",
      "Priority support",
      "Comprehensive server management",
      "GPU clustering support",
      "AI development framework suite",
      "Load balancing included",
    ],
  },
  {
    title: "Enterprise GPU",
    href: "/products/cloud-gpu",
    headline: "Ultimate GPU Computing for Mission-Critical Operations",
    category: PRODUCT_CATEGORIES.CLOUDGPU,
    description:
      "Our Enterprise GPU package represents the pinnacle of GPU computing, designed for organizations requiring exceptional performance, redundancy, and support for critical AI/ML operations. Ideal for: Enterprise AI/ML operations, large-scale model training, high-performance computing clusters, and mission-critical AI applications",
    buttonText: "Get Started",
    popular: false,
    inverse: false,
    free: false,
    price: 1500,
    features: [
      "4 x NVIDIA A100 with 80GB HBM2e each",
      "2 x AMD EPYC 7763 (128 cores/256 threads total)",
      "512GB DDR4 ECC RAM",
      "4 x 3.84TB NVMe SSD in RAID 10",
      "4 x 8TB SATA SSD in RAID 10",
      "Dual 10Gbps Network Ports with LACP",
      "100TB Monthly Bandwidth",
      "DDoS Protection up to 40Gbps",
      "Enterprise monitoring with AI-powered alerts",
      "Continuous backup with point-in-time recovery",
      "99.99% Uptime guarantee",
      "Dedicated account manager",
      "24/7 premium support",
      "Comprehensive server management",
      "GPU virtualization support",
      "Multi-zone failover capability",
    ],
  },

  {
    title: "Wordpress Premium",
    href: "/products/wordpress",
    headline: "Everything you need to create your website.",
    category: PRODUCT_CATEGORIES.WORDPRESS,
    description: "",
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
    title: "Wordpress Business",
    href: "/products/wordpress",
    headline: "Level up with more power and enhanced features.",
    category: PRODUCT_CATEGORIES.WORDPRESS,
    description: "",
    price: 14,
    buttonText: "Get Started",
    popular: true,
    inverse: true,
    free: false,
    features: [
      "100 websites",
      "Managed Hosting for WordPress",
      "~100 000 visits monthly",
      "200 GB SSD storage",
      "600 000 files and directories (inodes)",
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
    title: "Wordpress Professional",
    href: "/products/wordpress",
    headline:
      "Hosting for WordPress for high-traffic sites and large-scale projects.",
    category: PRODUCT_CATEGORIES.WORDPRESS,
    description: "",
    price: 40,
    buttonText: "Get Started",
    popular: false,
    inverse: true,
    free: false,
    features: [
      "300 websites",
      "Managed Hosting for WordPress",
      "~300 000 visits monthly",
      "250 GB SSD storage",
      "3 000 000 files and directories (inodes)",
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
    title: "Essential Server",
    href: "/products/bare-metal",
    headline: "Perfect for Growing Businesses and Development Teams",
    category: PRODUCT_CATEGORIES.BARE,
    description:
      "Our Essential Server package provides a robust foundation for businesses taking their first steps into dedicated hosting. Ideal for: Web hosting, development environments, small databases, and testing servers.",
    price: 120,
    buttonText: "Get Started",
    popular: false,
    inverse: true,
    free: false,
    features: [
      "12 x 240 GB SSD",
      "4 cores / 8 threads @ 3.8GHz",
      "32 GB RAM",
      "NVIDIA Grace CPU",
      "5 TB Bandwidth",
      "10 Gbps Network",
    ],
  },
  {
    title: "Professional Server",
    href: "/products/bare-metal",
    headline: "Engineered for High-Performance Applications",
    category: PRODUCT_CATEGORIES.BARE,
    description:
      "The Professional Server package delivers enhanced computing power and storage capabilities for businesses requiring superior performance and reliability. Ideal for: E-commerce platforms, busy websites, game servers, medium-sized databases, and containerized applications.",
    price: 185,
    buttonText: "Get Started",
    popular: false,
    inverse: true,
    free: false,
    features: [
      "2 x 960 GB SSD",
      "6 cores / 12 threads @ 4GHz",
      "32 GB RAM",
      "10 TB Bandwidth",
      "10 Gbps Network",
    ],
  },
  {
    title: "Enterprise Server",
    href: "/products/bare-metal",
    headline: "Ultimate Performance for Mission-Critical Operations",
    category: PRODUCT_CATEGORIES.BARE,
    description:
      "Our Enterprise Server package represents the pinnacle of dedicated hosting, designed for organizations requiring exceptional performance, redundancy, and support. Ideal for: Large-scale applications, high-traffic websites, enterprise databases, big data processing, and mission-critical workloads",
    price: 350,
    buttonText: "Get Started",
    popular: true,
    inverse: true,
    free: false,
    features: [
      "2 x 1.92 TB NVMe",
      "8 cores / 16 threads @ 3.2GHz",
      "128 GB RAM",
      "10 TB Bandwidth",
      "10 Gbps Network",
    ],
  },

  {
    title: "Standard Database",
    href: "/products/databases",
    headline: "Reliable Database Hosting for Growing Applications",
    category: PRODUCT_CATEGORIES.DATABASES,
    description:
      "Our Standard Database package provides a solid foundation for businesses requiring reliable database performance with essential management features. Ideal for: Small to medium-sized applications, development environments, and growing web platforms",
    price: 20,
    buttonText: "Get Started",
    popular: false,
    inverse: true,
    free: false,
    features: [
      "AMD EPYC 7313 (16 cores/32 threads)",
      "64GB DDR4 ECC RAM",
      "2 x 1.92TB NVMe SSD in RAID 1",
      "2 x 2TB SATA SSD in RAID 1",
      "1Gbps Dedicated Network Port",
      "5TB Monthly Bandwidth",
      "Basic DDoS Protection",
    ],
  },
  {
    title: "Professional Database",
    href: "/products/databases",
    headline: "Advanced Database Solutions for Business-Critical Applications",
    category: PRODUCT_CATEGORIES.DATABASES,
    description:
      "Our Professional Database solution delivers robust performance and advanced features for organizations requiring reliable database operations in demanding environments. Ideal for: Business-critical applications, high-traffic websites, and production environments requiring reliable performance.",
    price: 20,
    buttonText: "Get Started",
    popular: false,
    inverse: true,
    free: false,
    features: [
      "AMD EPYC 7543 (32 cores/64 threads)",
      "256GB DDR4 ECC RAM",
      "4 x 1.92TB NVMe SSD in RAID 10",
      "4 x 4TB SATA SSD in RAID 10",
      "Dual 5Gbps Network Ports",
      "20TB Monthly Bandwidth",
      "DDoS Protection up to 10Gbps",
    ],
  },
  {
    title: "Enterprise Database",
    href: "/products/databases",
    headline:
      "Business-critical applications, high-traffic websites, and production environments requiring reliable performance",
    category: PRODUCT_CATEGORIES.DATABASES,
    description:
      "Our Enterprise Database package delivers unmatched performance and reliability for organizations requiring the highest level of database capabilities and support. Ideal for: Enterprise applications, global operations, high-performance databases, and mission-critical data platforms",
    price: 20,
    buttonText: "Get Started",
    popular: false,
    inverse: true,
    free: false,
    features: [
      "2 x AMD EPYC 7763 (128 cores/256 threads total)",
      "512GB DDR4 ECC RAM",
      "8 x 3.84TB NVMe SSD in RAID 10",
      "8 x 8TB SATA SSD in RAID 10",
      "Dual 10Gbps Network Ports with LACP",
      "100TB Monthly Bandwidth",
      "DDoS Protection up to 40Gbps",
    ],
  },
]

export const FREE_HOSTING = PRICING_TIERS.find((item) => item.free)

export const PRICING: PricingCategories = [
  {
    type: "grouped",
    description:
      "These virtual machines run atop shared vCPUs, and are suitable for many business and personal applications: low traffic websites, blogs, CMS, dev/test environments, small databases, and much more.",
    category: {
      id: PRODUCT_CATEGORIES.CLOUD,
      name: PRODUCT_CATEGORIES.CLOUD,
    },
    groups: [
      {
        name: "Regular Perfomance",
        description: "Standard computing options for everyday workloads",
        tiers: [
          {
            title: "Regular Compute",
            href: "/products/cloud-compute",
            headline: "Easy-to-use, affordable VMs for many common workloads",
            buttonText: "Get Started",
            popular: false,
            inverse: true,
            free: true,
            price: 0,
            features: [
              "1 vCPU core",
              "512 MB of system RAM.",
              "500 GB of monthly data transfer.",
              "10 GB of  NVMe disk space",
            ],
          },
          {
            title: "Optimized Compute",
            href: "/products/cloud-compute",
            headline:
              "No noisy neighbors on these powerful VMs with built-in NVMe SSD.",
            price: 15,
            buttonText: "Get Started",
            popular: true,
            inverse: false,
            free: false,
            features: [
              "2 vCPUs core",
              "2 GB of system RAM.",
              "3000 GB of monthly data transfer.",
              "65 GB of NVMe disk space",
            ],
          },
          {
            title: "High Performance Compute",
            href: "/products/cloud-compute",
            headline: "Level up with more power and enhanced features.",
            price: 40,
            buttonText: "Get Started",
            popular: false,
            inverse: false,
            free: false,
            features: [
              "4 vCPUs core",
              "8 GB of system RAM.",
              "5000 GB of monthly data transfer.",
              "160 GB of NVMe disk space",
            ],
          },
        ],
      },
      {
        name: "High Perfomance",
        description: "Standard computing options for everyday workloads",
        tiers: [
          {
            title: "Regular Compute",
            href: "/products/cloud-compute",
            headline: "Easy-to-use, affordable VMs for many common workloads",
            buttonText: "Get Started",
            popular: false,
            inverse: true,
            free: false,
            price: 6,
            features: [
              "1 vCPU core",
              "1 GB of system RAM.",
              "2000 GB of monthly data transfer.",
              "25 GB of NVMe disk space",
            ],
          },
          {
            title: "Optimized Compute",
            href: "/products/cloud-compute",
            headline:
              "No noisy neighbors on these powerful VMs with built-in NVMe SSD.",
            price: 18,
            buttonText: "Get Started",
            popular: true,
            inverse: false,
            free: false,
            features: [
              "2 vCPUs core",
              "2 GiB of system RAM.",
              "4000 GiB of monthly data transfer.",
              "60 GB of NVMe disk space",
            ],
          },
          {
            title: "High Performance Compute",
            href: "/products/cloud-compute",
            headline: "Level up with more power and enhanced features.",
            price: 48,
            buttonText: "Get Started",
            popular: false,
            inverse: false,
            free: false,
            features: [
              "4 vCPUs core",
              "8 GiB of system RAM.",
              "6000 GiB of monthly data transfer.",
              "180 GB of NVMe disk space",
            ],
          },
        ],
      },
    ],
  },
  {
    type: "direct",
    description: "",
    category: {
      id: PRODUCT_CATEGORIES.BARE,
      name: PRODUCT_CATEGORIES.BARE,
    },
    tiers: [
      {
        title: "Essential",
        href: "/products/bare-metal",
        headline: "Perfect for Growing Businesses and Development Teams",
        price: 120,
        buttonText: "Get Started",
        popular: false,
        inverse: true,
        free: false,
        features: [
          "12 x 240 GB SSD",
          "4 cores / 8 threads @ 3.8GHz",
          "32 GB RAM",
          "5 TB Bandwidth",
          "10 Gbps Network",
        ],
      },
      {
        title: "Professional",
        href: "/products/bare-metal",
        headline: "Engineered for High-Performance Applications",
        price: 185,
        buttonText: "Get Started",
        popular: false,
        inverse: false,
        free: false,
        features: [
          "2 x 960 GB SSD",
          "6 cores / 12 threads @ 4GHz",
          "32 GB RAM",
          "10 TB Bandwidth",
          "10 Gbps Network",
        ],
      },
      {
        title: "Enterprise",
        href: "/products/bare-metal",
        headline: "Ultimate Performance for Mission-Critical Operations",
        price: 350,
        buttonText: "Get Started",
        popular: true,
        inverse: false,
        free: false,
        features: [
          "2 x 1.92 TB NVMe",
          "8 cores / 16 threads @ 3.2GHz",
          "128 GB RAM",
          "10 TB Bandwidth",
          "10 Gbps Network",
        ],
      },
    ],
  },
]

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
