"use client"

import { useQuery } from "@tanstack/react-query"
import { sanityFetch } from "@/sanity/lib/live"
import { TERMS_QUERY } from "@/sanity/lib/queries"
import { TypedObject } from "sanity"

import { PortableText } from "@portabletext/react"

import {
  PageHeader,
  PageHeaderDescription,
  PageHeaderHeading,
} from "@/components/page-header"
import { Shell } from "@/components/shell"
import { components } from "@/components/portable-component"

import { shortFormatter } from "@/utils"
import { Skeleton } from "./ui/skeleton"
import axios from "axios"

const TermsPageContent = () => {
  const { data: terms, isPending } = useQuery({
    queryKey: ["terms"],
    queryFn: async () => {
      const terms = await axios.get("/api/terms")

      return terms
    },
  })

  const content: TypedObject[] = terms?.data?.data?.body
  const lastReviewd: string = terms?.data?.data.publishedAt

  const date = new Date(lastReviewd)

  if (isPending) {
    return (
      <Shell as="article" variant="content" className="gap-16">
        <PageHeader>
          <PageHeaderHeading>Terms of Service</PageHeaderHeading>
          <Skeleton className="h-5 w-40" />
        </PageHeader>

        {/* First section */}
        <div className="space-y-4">
          <Skeleton className="h-8 w-full max-w-xl" />
          <div className="space-y-3">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-[95%]" />
            <Skeleton className="h-4 w-[90%]" />
          </div>
        </div>

        {/* Second section */}
        <div className="space-y-4">
          <Skeleton className="h-8 w-32" />
          <div className="space-y-3">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-[92%]" />
            <Skeleton className="h-4 w-[88%]" />
          </div>
        </div>

        {/* Third section */}
        <div className="space-y-4">
          <Skeleton className="h-8 w-32" />
          <div className="space-y-3">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-[92%]" />
            <Skeleton className="h-4 w-[88%]" />
          </div>
        </div>
      </Shell>
    )
  }

  return (
    <Shell as="article" variant="content">
      <PageHeader>
        <PageHeaderHeading>Terms of Service</PageHeaderHeading>
        <PageHeaderDescription>
          Last updated {shortFormatter.format(date)}.
        </PageHeaderDescription>
      </PageHeader>

      <PortableText value={content} components={components} />
    </Shell>
  )
}

export default TermsPageContent
