import { PageHeader, PageHeaderHeading } from "@/components/page-header"
import { Shell } from "@/components/shell"
import { Skeleton } from "@/components/ui/skeleton"

export default function Loading() {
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
