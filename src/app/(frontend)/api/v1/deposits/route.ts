// /app/api/deposits/route.ts
import { NextRequest, NextResponse } from "next/server"
import { db } from "@/db"
import { createCheckoutSession, stripe } from "@/lib/stripe"
import { currentUser } from "@clerk/nextjs/server"

export async function POST(req: NextRequest) {
  try {
    const auth = await currentUser()

    if (!auth) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 400 })
    }

    const user = await db.user.findFirst({
      where: { externalId: auth.id },
    })

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 400 })
    }
    const { amount, planName } = await req.json()

    // Check for existing active deposit
    const activeDeposit = await db.deposit.findFirst({
      where: {
        userId: user.id,
        status: "ACTIVE",
      },
    })

    if (activeDeposit) {
      return NextResponse.json(
        { error: "Active deposit exists" },
        { status: 400 }
      )
    }

    const plan = await db.investmentPlan.findUnique({
      where: { name: planName },
    })

    if (!plan) {
      return NextResponse.json({ error: "Invalid plan" }, { status: 400 })
    }

    if (amount < plan.minDeposit || amount > plan.maxDeposit) {
      return NextResponse.json({ error: "Invalid amount" }, { status: 400 })
    }

    const deposit = await db.deposit.create({
      data: {
        amount,
        userId: user.id,
        planId: plan.id,
        status: "PENDING",
      },
    })

    const stripeSession = await createCheckoutSession({
      userEmail: user.email,
      userId: user.id,
      amount: Math.round(amount * 100),
      depositId: deposit.id,
    })

    console.log("Deposit initiated", {
      userId: user.id,
      depositId: deposit.id,
    })

    return NextResponse.json({
      url: stripeSession.url,
      depositId: deposit.id,
    })
  } catch (error) {
    console.log("Deposit failed", { error })
    return NextResponse.json({ error: "Deposit failed" }, { status: 500 })
  }
}
