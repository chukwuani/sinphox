import Stripe from "stripe"

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2024-10-28.acacia",
  typescript: true,
})

export const createCheckoutSession = async ({
  userEmail,
  userId,
  amount,
  depositId,
}: {
  userEmail: string
  userId: string
  amount: number
  depositId: string
}) => {
  const session = await stripe.checkout.sessions.create({
    success_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?success=true`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/pricing`,
    mode: "payment",
    payment_method_types: ["card"],
    customer_email: userEmail,
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: "USD",
          unit_amount: amount,
          product_data: {
            name: "Get Verified",
            description: "Subscribe to get Instaclone Pro features",
          },
        },
      },
    ],
    metadata: {
      userId,
      userEmail,
      depositId,
    },
  })

  return session
}
