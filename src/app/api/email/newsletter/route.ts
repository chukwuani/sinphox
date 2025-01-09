import { emailSchema } from "@/lib/email-validator"
import { numberEncode } from "@/utils"
import { z } from "zod"

const joinNewsletterSchema = z.object({
  email: emailSchema.shape.email,
})

export async function POST(req: Request) {
  const input = joinNewsletterSchema.parse(await req.json())

  try {
    const mutations = {
      mutations: [
        {
          createIfNotExists: {
            _id: numberEncode(input.email),
            _type: "newsletter",
            email: input.email,
            subscriptionDate: new Date().toISOString(),
            isActive: true,
          },
        },
      ],
    }

    const response = await fetch(
      `https://${process.env.NEXT_PUBLIC_SANITY_PROJECT_ID}.api.sanity.io/v2021-06-07/data/mutate/${process.env.NEXT_PUBLIC_SANITY_DATASET}`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.SANITY_API_TOKEN}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(mutations),
      }
    )
    const result = await response.json()

    return new Response(JSON.stringify(result), { status: 200 })
  } catch (error) {
    console.error(error)

    if (error instanceof z.ZodError) {
      return new Response(error.message, { status: 422 })
    }

    if (error instanceof Error) {
      return new Response(error.message, { status: 500 })
    }

    return new Response("Something went wrong", { status: 500 })
  }
}
