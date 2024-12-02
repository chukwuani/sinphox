import { db } from "@/db"
import { currentUser } from "@clerk/nextjs/server"

export const getSelf = async () => {
  const self = await currentUser()
  const id = self ? self.id : ""

  const user = await db.user.findUnique({
    where: { externalId: id },
    include: {
      deposits: true,
      referredUsers: true,
    },
  })

  return user
}
