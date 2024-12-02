// /api/v1/users/route.ts
import { NextResponse } from "next/server"
import { db } from "@/db"
import { currentUser } from "@clerk/nextjs/server"

export async function GET() {
  try {
    const auth = await currentUser()

    if (!auth) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 400 })
    }

    const user = await db.user.findFirst({
      where: { externalId: auth.id },
    })

    if (user) {
      return NextResponse.json({ userExists: true })
    }

    await db.user.create({
      data: {
        username: auth.username as string,
        referralCode: auth.username as string,
        externalId: auth.id,
        email: auth.emailAddresses[0].emailAddress,
      },
    })

    return NextResponse.json({ userExists: false })
  } catch (error) {
    console.log("Fetching user failed", { error })
    return NextResponse.json({ error: "Fetching user failed" }, { status: 500 })
  }
}
