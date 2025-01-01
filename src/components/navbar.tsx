"use client"

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { usePathname } from "next/navigation"
import { useUser } from "@clerk/nextjs"

import { buttonVariants } from "./ui/button"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"
import { ShinyButton } from "./shiny-button"
import { MobileNav } from "./mobile-nav"

import { FREE_HOSTING, siteConfig } from "@/config"
import { cn } from "@/utils"

export const Navbar = () => {
  const currentUser = useUser()
  const pathname = usePathname()

  const user = currentUser.isLoaded ? currentUser.user : null

  return (
    <>
      {pathname === "/" && (
        <section className="bg-brand-700 w-full flex items-center justify-center px-6 py-3">
          <p className="text-sm text-white">
            Host your website for FREE with reliable, fast, and easy-to-use web
            servers{" "}
            <Link href={FREE_HOSTING?.href || ""} className="underline">
              Reserve Now
            </Link>
          </p>
        </section>
      )}

      <nav className="font-san sticky top-0 z-50 h-16 content-center w-full bg-background backdrop-blur-xl transition-all px-4 md:px-12">
        <header className="sticky top-0 flex h-16 items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 font-normal font-san"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-full">
              <span className="sr-only">Sinphox</span>
              <Image
                src="/Sinphox-Logo-Small.png"
                width={60}
                height={60}
                alt=""
              />
            </div>
            <span className="text-[28px] font-medium tracking-[-1.6px]">
              Sinphox
            </span>
          </Link>

          <NavigationMenu className="hidden md:flex">
            <NavigationMenuList>
              {siteConfig.mainNav.map((item) =>
                item?.items ? (
                  <NavigationMenuItem
                    key={item.title}
                    className="text-lg font-normal"
                  >
                    <NavigationMenuTrigger className="group inline-flex h-9 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-lg font-normal transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50">
                      {item.title}
                    </NavigationMenuTrigger>

                    <NavigationMenuContent>
                      <ul className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                        {item.items.map((item) => (
                          <ListItem
                            key={item.title}
                            title={item.title}
                            href={item.href}
                          >
                            {item.description}
                          </ListItem>
                        ))}
                      </ul>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                ) : (
                  item.href && (
                    <NavigationMenuItem
                      key={item.title}
                      className="text-lg font-normal"
                    >
                      <Link href={item.href} legacyBehavior passHref>
                        <NavigationMenuLink className="group inline-flex h-9 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-lg font-normal transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50">
                          {item.title}
                        </NavigationMenuLink>
                      </Link>
                    </NavigationMenuItem>
                  )
                )
              )}
            </NavigationMenuList>
          </NavigationMenu>

          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <>
                <div className="w-auto max-w-80">
                  <ShinyButton
                    href="/dashboard"
                    isArrow
                    className="relative rounded-full z-10 h-11 px-6 w-full text-sm shadow-lg transition-shadow duration-300 hover:shadow-xl"
                  >
                    Dashboard
                  </ShinyButton>
                </div>
              </>
            ) : (
              <>
                <Link
                  href="/contact"
                  className={cn(
                    buttonVariants({ variant: "outline" }),
                    "inline-flex text-lg font-normal rounded-full"
                  )}
                >
                  Contact Sales
                </Link>

                <div className="w-auto max-w-80">
                  <ShinyButton
                    href="/products"
                    className="relative rounded-full z-10 h-11 w-full text-base shadow-lg transition-shadow duration-300 hover:shadow-xl"
                  >
                    Get Started
                  </ShinyButton>
                </div>
              </>
            )}
          </div>

          <MobileNav user={JSON.parse(JSON.stringify(user))} />
        </header>
      </nav>
    </>
  )
}

const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a">
>(({ className, title, children, href, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <Link
          ref={ref}
          href={String(href)}
          className={cn(
            "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
            className
          )}
          {...props}
        >
          <div className="text-sm font-medium leading-none">{title}</div>
          <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
            {children}
          </p>
        </Link>
      </NavigationMenuLink>
    </li>
  )
})
ListItem.displayName = "ListItem"
