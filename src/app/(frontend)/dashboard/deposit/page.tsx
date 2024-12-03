import { DashboardPage } from "@/components/dashboard-page"
import { db } from "@/db"
import { currentUser } from "@clerk/nextjs/server"
import { redirect } from "next/navigation"
import { DataTable } from "./data-table"
import { columns } from "./columns"
import { getUserDeposit } from "@/lib/deposit-service"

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

  const data = await getUserDeposit(user.id)

  return (
    <DashboardPage title="Deposit">
      <DataTable columns={columns} data={data} />
    </DashboardPage>
  )
}

export default Page
