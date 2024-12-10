"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

import { useQuery } from "@tanstack/react-query"

import { DataTable } from "./_components/data-table"
import { columns } from "./_components/columns"
import { getUserDeposit } from "@/lib/deposit-service"
import DepositCard from "./_components/deposit-card"

export const DepositPageContent = () => {
  const { data, isPending: isDepositLoading } = useQuery({
    queryKey: ["user-deposit"],
    queryFn: async () => {
      const deposits = await getUserDeposit()

      return deposits
    },
  })

  if (isDepositLoading || !data) {
    return (
      <div className="space-y-6">
        <div className="grid gap-4 md:grid-cols-2">
          <Card className="p-6">
            <div className="space-y-4">
              <Skeleton className="h-5 w-32" />
              <Skeleton className="h-10 w-40" />
            </div>
          </Card>
          <Card className="p-6">
            <div className="space-y-4">
              <Skeleton className="h-5 w-32" />
              <Skeleton className="h-10 w-40" />
            </div>
          </Card>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Skeleton className="h-10 w-[200px]" />
            <div className="flex gap-2">
              <Skeleton className="h-10 w-[100px]" />
              <Skeleton className="h-10 w-[100px]" />
            </div>
          </div>

          <div className="rounded-lg border">
            <div className="grid grid-cols-5 gap-4 p-4 border-b">
              <Skeleton className="h-4 w-20" />
              <Skeleton className="h-4 w-20" />
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-4 w-16" />
              <Skeleton className="h-4 w-24" />
            </div>

            {[...Array(3)].map((_, i) => (
              <div key={i} className="grid grid-cols-5 gap-4 p-4 border-b">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-4 w-16" />
                <Skeleton className="h-4 w-16" />
                <Skeleton className="h-4 w-24" />
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between py-4">
            <Skeleton className="h-4 w-[100px]" />
            <div className="flex gap-2">
              <Skeleton className="h-8 w-8" />
              <Skeleton className="h-8 w-8" />
              <Skeleton className="h-8 w-8" />
              <Skeleton className="h-8 w-8" />
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <section className="flex flex-col space-y-6 font-geist">
      <DepositCard data={data} />
      <DataTable columns={columns} data={data} />
    </section>
  )
}
