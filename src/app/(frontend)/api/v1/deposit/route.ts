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
    const { amount, planName, referralCode } = await req.json()

    // Check for existing active deposit
    const activeDeposit = await db.deposit.findFirst({
      where: {
        userId: user.id,
        status: "ACTIVE",
      },
    })

    if (activeDeposit) {
      return NextResponse.json(
        { error: "User already has an active deposit exists" },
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
      return NextResponse.json(
        { error: "Invalid deposit amount for plan" },
        { status: 400 }
      )
    }

    const deposit = await db.deposit.create({
      data: {
        amount,
        userId: user.id,
        planId: plan.id,
        status: "PENDING",
      },
    })

    if (referralCode) {
      const referrer = await db.user.findUnique({
        where: { referralCode },
      })

      if (referrer && referrer.id !== user.id) {
        const referralBonus = amount * 0.1 // 10% referral bonus
        await db.referralRelation.create({
          data: {
            referrerId: referrer.id,
            referredId: user.id,
            commission: referralBonus,
          },
        })

        await db.user.update({
          where: { id: referrer.id },
          data: {
            balance: { increment: referralBonus },
          },
        })
      }
    }

    const stripeSession = await createCheckoutSession({
      userEmail: user.email,
      userId: user.id,
      amount: Math.round(amount * 100),
      depositId: deposit.id,
    })

    return NextResponse.json({
      url: stripeSession.url,
      depositId: deposit.id,
    })
  } catch (error) {
    console.log("Deposit failed", { error })

    return NextResponse.json(
      { error: "Failed to process deposit" },
      { status: 500 }
    )
  }
}
