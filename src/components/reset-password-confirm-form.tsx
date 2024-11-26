"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import ViewPassword from "@/components/view-password"

import { toast } from "sonner"

import { z } from "zod"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useSignIn } from "@clerk/nextjs"

const resetPasswordSchema = z
  .object({
    password: z
      .string()
      .min(8, {
        message: "Password must be at least 8 characters long",
      })
      .max(100, {
        message: "Password must be at most 100 characters long",
      }),
    confirmPassword: z
      .string()
      .min(8, {
        message: "Password must be at least 8 characters long",
      })
      .max(100, {
        message: "Password must be at most 100 characters long",
      }),
    code: z
      .string()
      .min(6, {
        message: "Verification code must be 6 characters long",
      })
      .max(6),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  })

type Inputs = z.infer<typeof resetPasswordSchema>

const ResetPasswordForm = () => {
  const router = useRouter()

  const { isLoaded, signIn, setActive } = useSignIn()
  const [showPassword, setShowPassword] = useState(false)
  const [showPasswordConfirm, setShowPasswordConfirm] = useState(false)

  const [isLoading, startTransition] = useTransition()

  const { register, handleSubmit } = useForm<Inputs>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
      code: "",
    },
  })

  const handleResetPassword = (data: Inputs) => {
    if (!isLoaded) return
    startTransition(async () => {
      try {
        const attemptFirstFactor = await signIn.attemptFirstFactor({
          strategy: "reset_password_email_code",
          code: data.code,
          password: data.password,
        })

        if (attemptFirstFactor.status === "complete") {
          await setActive({
            session: attemptFirstFactor.createdSessionId,
          })
          toast.success("Password Reset", {
            description:
              "Your password reset was successful! Please log in with your new credentials.",
          })

          router.push("/login")
        } else {
          console.error(attemptFirstFactor)
        }
      } catch (error: any) {
        console.log(error)

        toast.error("Request Failed", {
          description: "An error occurred! Please try again",
        })
      }
    })
  }

  return (
    <>
      <div className="grid gap-2">
        <Label htmlFor="password">Reset Code</Label>

        <Input
          className="bg-slate-50 border-0"
          {...register("code")}
          id="code"
          type="text"
          placeholder="567489"
          autoComplete="off"
          required
        />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="password">New password</Label>

        <section className="flex items-center relative">
          <Input
            className="bg-slate-50 border-0 pr-8"
            {...register("password")}
            id="password"
            placeholder="!wP3&zM7#kD2$qS"
            type={showPassword ? "text" : "password"}
            required
          />

          <ViewPassword
            showPassword={showPassword}
            setShowPassword={setShowPassword}
          />
        </section>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="password">Confirm password</Label>

        <section className="flex items-center relative">
          <Input
            className="bg-slate-50 border-0 pr-8"
            {...register("confirmPassword")}
            id="passwordConfirm"
            placeholder="!wP3&zM7#kD2$qS"
            type={showPasswordConfirm ? "text" : "password"}
            required
          />

          <ViewPassword
            showPassword={showPasswordConfirm}
            setShowPassword={setShowPasswordConfirm}
          />
        </section>
      </div>

      <Button
        disabled={isLoading}
        onClick={handleSubmit(handleResetPassword)}
        type="submit"
        className="w-full"
      >
        Reset Password
      </Button>
    </>
  )
}
export default ResetPasswordForm
