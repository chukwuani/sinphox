"use client"

import { useState, useTransition } from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

import { toast } from "sonner"
import { useSignIn } from "@clerk/nextjs"
import { useRouter } from "next/navigation"

const ForgotPasswordForm = () => {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const { isLoaded, signIn } = useSignIn()

  const [isLoading, startTransition] = useTransition()

  const handleForgotPassword = () => {
    if (!isLoaded) return

    startTransition(async () => {
      try {
        const firstFactor = await signIn.create({
          strategy: "reset_password_email_code",
          identifier: email,
        })

        if (firstFactor.status === "needs_first_factor") {
          router.push("/forgot-password/confirm")
          toast.message("Check your email", {
            description: "We sent you a 6-digit verification code.",
          })
        }

        toast.success("Check your email", {
          description: "Good news! We've sent a password reset link",
        })
      } catch (error: any) {
        console.log(error)

        toast.error("Request Failed", {
          description:
            "We encountered an issue while trying to send the password reset email",
        })
      }
    })
  }

  return (
    <>
      <div className="grid gap-2">
        <Label htmlFor="email">Email</Label>
        <Input
          className="bg-slate-50 border-0"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          id="email"
          type="email"
          placeholder="m@example.com"
          required
        />
      </div>

      <Button
        disabled={isLoading}
        onClick={handleForgotPassword}
        type="submit"
        className="w-full"
      >
        Get code
      </Button>
    </>
  )
}
export default ForgotPasswordForm
