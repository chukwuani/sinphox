"use server"

import { db } from "@/db"
import { currentUser } from "@clerk/nextjs/server"

export async function getUserStatus() {
  const auth = await currentUser()

  if (!auth) {
    throw new Error("Unauthorized")
  }

  const user = await db.user.findFirst({
    where: { externalId: auth.id },
  })

  if (user) {
    return { userExists: true }
  }

  await db.user.create({
    data: {
      username: auth.username as string,
      referralCode: auth.username as string,
      externalId: auth.id,
      email: auth.emailAddresses[0].emailAddress,
    },
  })

  return { userExists: false }
}
