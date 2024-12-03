"use server"

import { db } from "@/db"
import { currentUser } from "@clerk/nextjs/server"

export const getUserDeposit = async (userId: string) => {
  const self = await currentUser()

  if (!self) {
    throw new Error("Unauthorized!")
  }

  const userDeposits = await db.deposit.findMany({
    where: {
      userId,
    },
  })

  return userDeposits
}
