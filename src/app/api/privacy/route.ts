import { sanityFetch } from "@/sanity/lib/live"
import { PRIVACY_QUERY, TERMS_QUERY } from "@/sanity/lib/queries"

export async function GET(req: Request) {
  try {
    const privacy = await sanityFetch({
      query: PRIVACY_QUERY,
    })

    return new Response(JSON.stringify(privacy), { status: 200 })
  } catch (error) {
    console.error(error)

    if (error instanceof Error) {
      return new Response(error.message, { status: 500 })
    }

    return new Response("Something went wrong", { status: 500 })
  }
}
