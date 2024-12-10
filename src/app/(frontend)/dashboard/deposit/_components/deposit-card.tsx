"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { currencyFormatter } from "@/utils"
import { Deposit } from "@prisma/client"

const DepositCard = ({ data }: { data: Deposit[] }) => {
  const activeDeposit = data.filter((item) => item.status === "ACTIVE")[0]
  const sumPendingDeposits = data
    .filter((item) => item.status === "PENDING")
    .reduce((sum, deposit) => {
      return sum + Number(deposit.amount)
    }, 0)

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Active Deposit</CardTitle>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            className="h-5 w-5 text-[#3659B1]"
          >
            <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
          </svg>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {currencyFormatter.format(+activeDeposit.amount)}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Pending Deposit</CardTitle>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            className="h-5 w-5 text-[#3659B1]"
          >
            <rect width="20" height="14" x="2" y="5" rx="2" />
            <path d="M2 10h20" />
          </svg>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            {currencyFormatter.format(sumPendingDeposits)}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
export default DepositCard
