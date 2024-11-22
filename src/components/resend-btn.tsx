"use client"

import { useRouter } from "next/navigation"
import { useTransition } from "react"

import { toast } from "sonner"
import axios from "axios"

import { Button } from "./ui/button"
import { useSignUp } from "@clerk/nextjs"

const ResendBtn = ({ email }: { email: string }) => {
  const router = useRouter()
  const [isLoading, startTransition] = useTransition()

  const { isLoaded, signUp } = useSignUp()

  const handleResendEmail = () => {
    if (!email || !isLoaded) {
      return toast.error("Request Failed", {
        description: "An error occurred! Please try again",
      })
    }

    startTransition(async () => {
      try {
        // Send email verification code
        await signUp.prepareEmailAddressVerification({
          strategy: "email_code",
        })

        toast.success("Check your email", {
          description:
            "Check your email. We sent you a 6-digit verification code.",
        })
      } catch (error: any) {
        toast.error("Request failed", {
          description: JSON.stringify(error, null, 2),
        })
      }
    })
  }

  return (
    <Button
      disabled={isLoading}
      onClick={handleResendEmail}
      className="p-0"
      variant="link"
    >
      Resend
    </Button>
  )
}
export default ResendBtn
