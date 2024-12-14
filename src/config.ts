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
    title: "Basic",
    description: "Perfect for starting investors",
    weeklyROI: 10,
    buttonText: "Select Plan",
    popular: false,
    inverse: false,
    minDeposit: 50,
    maxDeposit: 5000,
    features: [
      "The minimum deposit to Products is $50",
      "The maximum deposit allowed is $5000",
      "Enjoy 10% weekly ROI",
      "Earn a 10% referral commission",
      "Standard customer support",
    ],
  },
  {
    title: "Master",
    description: "For serious investors",
    weeklyROI: 25,
    buttonText: "Select Plan",
    popular: true,
    inverse: true,
    minDeposit: 2000,
    maxDeposit: 40000,
    features: [
      "The minimum deposit to get started is $2000",
      "The maximum deposit allowed is $40,000",
      "Enjoy 25% weekly ROI",
      "Earn a 10% referral commission",
      "Priority customer support",
    ],
  },
  {
    title: "Super",
    description: "Maximum returns for large investments",
    weeklyROI: 50,
    buttonText: "Select Plan",
    popular: false,
    inverse: false,
    minDeposit: 5000,
    maxDeposit: 1000000,
    features: [
      "The minimum deposit to get started is $5,000",
      "The maximum deposit allowed is $1,000,000",
      "Enjoy 50% weekly ROI",
      "Earn a 10% referral commission",
      "24/7 customer support",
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
      href: "/about",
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
      title: "Company",
      href: "/company",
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
          title: "Company",
          href: "/company",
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
          external: false,
        },
        {
          title: "Contact Sales",
          href: "/contact",
          external: true,
        },
      ],
    },
  ],
}
