"use client"

import { buttonVariants } from "@/components/ui/button"
import { Modal } from "@/components/ui/modal"
import { cn } from "@/utils"
import { UserButton } from "@clerk/nextjs"
import {
  AlignJustify,
  Banknote,
  Gem,
  Handshake,
  Home,
  Key,
  LucideIcon,
  MessageCircleMore,
  Receipt,
  Settings,
  X,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { PropsWithChildren, useState } from "react"

interface SidebarItem {
  href: string
  icon: LucideIcon
  text: string
}

interface SidebarCategory {
  category: string
  items: SidebarItem[]
}

const SIDEBAR_ITEMS: SidebarCategory[] = [
  {
    category: "Overview",
    items: [
      { href: "/dashboard", icon: Home, text: "Dashboard" },
      { href: "/deposit", icon: Banknote, text: "Deposit" },
      { href: "/withdraw", icon: Receipt, text: "Withdrawal" },
      { href: "/transactions", icon: Handshake, text: "Transactions" },
    ],
  },
  {
    category: "Account",
    items: [{ href: "/dashboard/upgrade", icon: Gem, text: "Change Plan" }],
  },
  {
    category: "Help",
    items: [
      {
        href: "/dashboard/account-settings",
        icon: Settings,
        text: "Account Settings",
      },
      {
        href: "/dashboard/support",
        icon: MessageCircleMore,
        text: "Support",
      },
    ],
  },
]

const Sidebar = ({ onClose }: { onClose?: () => void }) => {
  return (
    <div className="space-y-4 relative z-20 flex flex-col h-full">
      {/* logo */}
      <Link href="/" className="flex items-center gap-2 font-normal font-san">
        <div className="flex h-8 w-8 items-center justify-center rounded-full">
          <span className="sr-only">Widdie</span>
          <Image src="/logo.png" width={50} height={50} alt="" />
        </div>
        <span className="text-[28px] font-medium tracking-[-1.6px]">
          Widdie
        </span>
      </Link>

      {/* navigation items */}
      <div className="flex-grow">
        <ul>
          {SIDEBAR_ITEMS.map(({ category, items }) => (
            <li key={category} className="mb-4">
              <p className="text-xs font-medium leading-6 text-zinc-500">
                {category}
              </p>
              <div className="-mx-2 flex flex-1 flex-col">
                {items.map((item, i) => (
                  <Link
                    key={i}
                    href={item.href}
                    className={cn(
                      buttonVariants({ variant: "ghost" }),
                      "w-full justify-start group flex items-center gap-x-2.5 rounded-md px-2 py-1.5 text-sm font-medium leading-6 text-zinc-700 hover:bg-gray-50 transition"
                    )}
                    onClick={onClose}
                  >
                    <item.icon className="size-4 text-zinc-500 group-hover:text-zinc-700" />
                    {item.text}
                  </Link>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="flex flex-col">
        <UserButton
          showName
          appearance={{
            elements: {
              userButtonBox: "flex-row-reverse",
            },
          }}
        />
      </div>
    </div>
  )
}

const Layout = ({ children }: PropsWithChildren) => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)

  return (
    <div className="relative h-screen flex flex-col md:flex-row bg-white overflow-hidden">
      {/* sidebar for desktop */}
      <div className="hidden md:block w-64 border-r border-gray-100 p-6 h-full text-brand-900 relative z-10 overflow-y-auto">
        <Sidebar />
      </div>

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* mobile header */}
        <div className="md:hidden flex items-center justify-between h-16 px-6 md:px-12">
          <Link
            href="/"
            className="flex items-center gap-2 font-normal font-san"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-full">
              <span className="sr-only">Widdie</span>
              <Image src="/logo.png" width={50} height={50} alt="" />
            </div>
            <span className="text-[28px] font-medium tracking-[-1.6px]">
              Widdie
            </span>
          </Link>

          <button onClick={() => setIsDrawerOpen(true)}>
            <AlignJustify className="size-6" />
          </button>
        </div>

        {/* main content area */}
        <div className="flex-1 overflow-y-auto bg-gray-50 shadow-md py-4 md:py-6 relative z-10">
          <div className="relative min-h-full flex flex-col">
            <div className="h-full flex flex-col flex-1 space-y-4">
              {children}
            </div>
          </div>
        </div>

        <Modal
          className="p-4"
          showModal={isDrawerOpen}
          setShowModal={setIsDrawerOpen}
        >
          <Sidebar />
        </Modal>
      </div>
    </div>
  )
}

export default Layout
