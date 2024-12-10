import { DashboardPage } from "@/components/dashboard-page"
import { db } from "@/db"
import { currentUser } from "@clerk/nextjs/server"
import { redirect } from "next/navigation"
import { UpgradePageContent } from "./upgrade-page-content"

const Page = async () => {
  const auth = await currentUser()

  if (!auth) {
    redirect("/login")
  }

  const user = await db.user.findUnique({
    where: { externalId: auth.id },
    select: {
      deposits: {
        where: {
          status: "ACTIVE",
        },
        select: {
          plan: true,
        },
      },
    },
  })

  if (!user) {
    redirect("/login")
  }

  return (
    <DashboardPage title="Change Plan">
      <UpgradePageContent plan={user.deposits[0].plan.name} />
    </DashboardPage>
  )
}

export default Page
