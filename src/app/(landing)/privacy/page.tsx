import { Metadata } from "next"
import { PortableText } from "@portabletext/react"

import {
  PageHeader,
  PageHeaderDescription,
  PageHeaderHeading,
} from "@/components/page-header"
import { Shell } from "@/components/shell"
import { components } from "@/components/portable-component"

import { sanityFetch } from "@/sanity/lib/live"
import { PRIVACY_QUERY } from "@/sanity/lib/queries"
import { TypedObject } from "sanity"

import { shortFormatter } from "@/utils"

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL!),
  title: "Privacy Policy",
}

export default async function PrivacyPage() {
  const privacy: any = await sanityFetch({
    query: PRIVACY_QUERY,
  })

  const content: TypedObject[] = privacy?.data.body
  const lastReviewd: string = privacy?.data.publishedAt

  const date = new Date(lastReviewd)

  return (
    <Shell as="article" variant="content">
      <PageHeader>
        <PageHeaderHeading>Privacy Policy</PageHeaderHeading>
        <PageHeaderDescription>
          Last updated {shortFormatter.format(date)}.
        </PageHeaderDescription>
      </PageHeader>

      <PortableText value={content} components={components} />
    </Shell>
  )
}
