"use client"

import { ReactNode } from "react"
import { Heading } from "./heading"

interface DashboardPageProps {
  title: string
  children?: ReactNode
  hideBackButton?: boolean
  cta?: ReactNode
}

export const DashboardPage = ({
  title,
  children,
  cta,
  hideBackButton,
}: DashboardPageProps) => {
  return (
    <section className="flex-1 h-full w-full flex flex-col">
      <div className="w-full px-6 sm:px-8 flex justify-between">
        <div className="w-full flex flex-col sm:flex-row items-start sm:items-center gap-6 justify-between">
          <div className="flex flex-col items-start gap-1">
            <Heading className="sm:text-5xl font-normal">{title}</Heading>
          </div>

          {cta ? <div className="w-fit">{cta}</div> : null}
        </div>
      </div>

      <div className="flex-1 p-6 sm:p-8 flex flex-col overflow-y-auto">
        {children}
      </div>
    </section>
  )
}
