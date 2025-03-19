"use client"

import Image from "next/image"
import Link from "next/link"

import { siteConfig } from "@/config"
import { cn } from "@/utils"

import JoinNewsletterForm from "./join-newsletter-form"
import { Icons } from "./icons"
import { Shell } from "./shell"
import { buttonVariants } from "./ui/button"

export default function Footer() {
  const currentYear = new Date().getFullYear()
  return (
    <footer className="w-full flex justify-center p-6 sm:p-12 sm:pb-8 bg-brand-25 z-20 relative">
      <Shell className="!p-0">
        <section
          id="footer-content"
          aria-labelledby="footer-content-heading"
          className="flex flex-col gap-10 xl:flex-row lg:gap-20 mb-4"
        >
          <div className="space-y-6 max-w-[250px] col-span-1">
            <Link
              href="/"
              className="flex items-center gap-2 font-normal font-san"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-full">
                <span className="sr-only">Sinphox</span>
                <Image
                  src="/Sinphox-Logo-Small.png"
                  width={50}
                  height={50}
                  alt=""
                />
              </div>
              <span className="text-[28px] font-medium tracking-[-1.6px]">
                Sinphox
              </span>
            </Link>

            <p className="text-muted-foreground text-sm leading-relaxed">
              We offer a wide range of hosting plans to suit your needs.
            </p>

            <div className="flex items-center space-x-1">
              <Link
                href={siteConfig.links.instagram}
                target="_blank"
                rel="noreferrer"
                className={cn(
                  buttonVariants({
                    size: "icon",
                    variant: "ghost",
                  })
                )}
              >
                <Icons.instagram className="size-6" aria-hidden="true" />
                <span className="sr-only">Instagram</span>
              </Link>
            </div>
          </div>

          <section
            id="footer-links"
            aria-labelledby="footer-links-heading"
            className="grid flex-1 grid-cols-1 gap-10 xxs:grid-cols-2 sm:grid-cols-3"
          >
            {siteConfig.footerNav.map((item) => (
              <div key={item.title} className="space-y-3">
                <h4 className="text-base font-san font-medium">{item.title}</h4>
                <ul className="space-y-2.5 font-san">
                  {item.items.map((link) => (
                    <li key={link.title}>
                      <Link
                        href={link.href}
                        target={link?.external ? "_blank" : undefined}
                        rel={link?.external ? "noreferrer" : undefined}
                        className="text-sm text-muted-foreground transition-colors hover:text-brand-700"
                      >
                        {link.title}
                        <span className="sr-only">{link.title}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <JoinNewsletterForm />
        </section>

        <div className="flex flex-col md:flex-row justify-end items-center gap-4 w-full">
          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <span>© {currentYear} Sinphox Ltd. All Rights Reserved.</span>
          </div>
        </div>
      </Shell>
    </footer>
  )
}
