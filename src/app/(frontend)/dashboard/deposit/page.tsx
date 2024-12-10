import { DashboardPage } from "@/components/dashboard-page"
import { db } from "@/db"
import { currentUser } from "@clerk/nextjs/server"
import { redirect } from "next/navigation"
import { DataTable } from "./_components/data-table"
import { columns } from "./_components/columns"
import { getUserDeposit } from "@/lib/deposit-service"
import DepositCard from "./_components/deposit-card"
import { DepositPageContent } from "./deposit-page-content"
import { ShinyButton } from "@/components/ui/button"
import { PlusIcon } from "lucide-react"

const Page = async () => {
  const auth = await currentUser()

  if (!auth) {
    redirect("/login")
  }

  const user = await db.user.findUnique({
    where: { externalId: auth.id },
  })

  if (!user) {
    return redirect("/welcome")
  }

  return (
    <DashboardPage
      title="Deposit"
      cta={
        <ShinyButton className="w-full sm:w-fit">
          <PlusIcon className="size-4 mr-2" />
          Top-up balance
        </ShinyButton>
      }
    >
      <DepositPageContent />
    </DashboardPage>
  )
}

export default Page
