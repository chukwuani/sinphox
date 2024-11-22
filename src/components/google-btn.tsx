"use client"

import React from "react"
import Image from "next/image"

import { Button } from "./ui/button"

import { useSignIn } from "@clerk/nextjs"
import { type OAuthStrategy } from "@clerk/types"
import { toast } from "sonner"

const GoogleBtn = () => {
  const [loading, setLoading] = React.useState<OAuthStrategy | null>(null)
  const { signIn, isLoaded: signInLoaded } = useSignIn()

  async function oauthSignIn(provider: OAuthStrategy) {
    if (!signInLoaded) return null

    try {
      setLoading(provider)
      await signIn.authenticateWithRedirect({
        strategy: provider,
        redirectUrl: "/sso-callback",
        redirectUrlComplete: "/dashboard",
      })
    } catch (error) {
      console.log(error)

      toast.error("Oauth Failed!", {
        description: JSON.stringify(error, null, 2),
      })
    } finally {
      setLoading(null)
    }
  }

  return (
    <Button
      disabled={!!loading}
      onClick={() => void oauthSignIn("oauth_google")}
      variant="outline"
      className="w-full"
    >
      <Image
        src="/icons/google.svg"
        width={20}
        height={20}
        quality={100}
        alt="Google"
        title="Google"
        className="size-5"
      />
    </Button>
  )
}

export default GoogleBtn
