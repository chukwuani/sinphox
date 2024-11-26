import Stripe from "stripe"

export const stripe = new Stripe(
  "sk_test_51MehMTCUyFKK69CEgz05EP4yBl11bMcEM39sYWWZzzjzvjeNjA3qEANbNeSltLVBO6bppwSo74ExTlO6WM1P7rcQ00pvmhdCP0",
  {
    apiVersion: "2024-10-28.acacia",
    typescript: true,
  }
)

export const createCheckoutSession = async ({
  userEmail,
  userId,
}: {
  userEmail: string
  userId: string
}) => {
  const session = await stripe.checkout.sessions.create({
    line_items: [
      {
        price: "price_1QBHVBA19umTXGu8gzhUCSG7",
        quantity: 1,
      },
    ],
    mode: "payment",
    success_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard?success=true`,
    cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/pricing`,
    customer_email: userEmail,
    metadata: {
      userId,
    },
  })

  return session
}
