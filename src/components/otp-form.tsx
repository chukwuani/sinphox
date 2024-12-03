"use client"

import { useRouter, useSearchParams } from "next/navigation"
import { useState, useTransition } from "react"

import axios from "axios"
import { toast } from "sonner"

import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from "@/components/ui/input-otp"
import { Button } from "@/components/ui/button"
import { useSignUp } from "@clerk/nextjs"
import { ClerkAPIError } from "@clerk/types"

const OtpForm = () => {
  const router = useRouter()
  const params = useSearchParams()
  const ref = params.get("ref")

  const { isLoaded, signUp, setActive } = useSignUp()

  const [code, setCode] = useState("")
  const [isLoading, startTransition] = useTransition()

  const handleVerifyEmail = () => {
    if (!code || !isLoaded) {
      return toast.error("Request Failed", {
        description: "An error occurred! Please try again",
      })
    }

    startTransition(async () => {
      try {
        const completeSignUp = await signUp.attemptEmailAddressVerification({
          code,
        })

        if (completeSignUp.status !== "complete") {
          console.log(JSON.stringify(completeSignUp, null, 2))
        }

        if (completeSignUp.status === "complete") {
          await setActive({ session: completeSignUp.createdSessionId })

          toast.success("Verification success", {
            description: "Your account has been verified. Welcome",
          })

          if (ref) {
            router.push(`/welcome?ref=${ref}`)
          } else {
            router.push("/welcome")
          }
        }
      } catch (error: any) {
        let clerkErr: ClerkAPIError = JSON.parse(JSON.stringify(error, null, 2))
          .errors[0]

        console.log(error)

        toast.error("Verification failed", {
          description: clerkErr.longMessage,
        })
      }
    })
  }

  return (
    <>
      <InputOTP value={code} onChange={(val) => setCode(val)} maxLength={6}>
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
        </InputOTPGroup>

        <InputOTPSeparator />

        <InputOTPGroup>
          <InputOTPSlot index={2} />
          <InputOTPSlot index={3} />
        </InputOTPGroup>

        <InputOTPSeparator />

        <InputOTPGroup>
          <InputOTPSlot index={4} />
          <InputOTPSlot index={5} />
        </InputOTPGroup>
      </InputOTP>

      <Button
        disabled={isLoading}
        onClick={handleVerifyEmail}
        className="w-full mt-4"
        type="submit"
      >
        Confirm
      </Button>
    </>
  )
}
export default OtpForm
