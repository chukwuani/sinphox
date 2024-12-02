import Stripe from "stripe"

import { headers } from "next/headers"
import { NextResponse } from "next/server"

import { stripe } from "@/lib/stripe"
import { db } from "@/db"

export async function POST(req: Request) {
  const body = await req.text()
  const signature = headers().get("Stripe-Signature") as string

  let event: Stripe.Event

  try {
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET!
    )
  } catch (error: any) {
    return new NextResponse(`Webhook error: ${error.message}`, {
      status: 400,
    })
  }

  const session = event.data.object as Stripe.Checkout.Session

  if (event.type === "checkout.session.completed") {
    if (!session?.metadata?.depositId) {
      return new NextResponse("Deposit ID is required", { status: 400 })
    }

    await db.deposit.update({
      where: {
        id: session.metadata.depositId,
        status: "PENDING",
      },
      data: {
        status: "ACTIVE",
      },
    })
  }

  return new NextResponse(null, { status: 200 })
}
