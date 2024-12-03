"use server"

import { db } from "@/db"
import { currentUser } from "@clerk/nextjs/server"

export const getUserDashboard = async () => {
  const self = await currentUser()

  if (!self) {
    throw new Error("Unauthorized!")
  }

  const user = await db.user.findUnique({
    where: {
      externalId: self.id,
    },
    include: {
      deposits: {
        where: {
          status: "ACTIVE",
        },
      },
      referredUsers: {
        include: {
          referred: true,
        },
      },
    },
  })

  return user
}
