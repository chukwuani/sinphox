"use client"

import { useState, useTransition } from "react"
import { useRouter, useSearchParams } from "next/navigation"

import { Button } from "@/components/ui/button"
import ViewPassword from "@/components/view-password"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

import axios from "axios"
import { toast } from "sonner"
import { useForm } from "react-hook-form"

import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { useSignUp } from "@clerk/nextjs"
import { ClerkAPIError } from "@clerk/types"

const signupSchema = z.object({
  firstname: z
    .string({
      message: "Please enter a firstname",
    })
    .min(1),
  lastname: z
    .string({
      message: "Please enter a lastname",
    })
    .min(1),
  username: z
    .string({
      message: "Please enter a username",
    })
    .min(1),
  email: z.string().email({
    message: "Please enter a valid email address",
  }),
  password: z
    .string()
    .min(8, {
      message: "Password must be at least 8 characters long",
    })
    .max(100, {
      message: "Password must be at most 100 characters long",
    }),
})

type Inputs = z.infer<typeof signupSchema>

const SignupForm = () => {
  const router = useRouter()
  const params = useSearchParams()
  const ref = params.get("ref")

  const { isLoaded, signUp } = useSignUp()

  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, startTransition] = useTransition()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Inputs>({
    resolver: zodResolver(signupSchema),
    mode: "onChange",
    reValidateMode: "onChange",
    defaultValues: {
      firstname: "",
      lastname: "",
      username: "",
      email: "",
      password: "",
    },
  })

  const handleSignup = (data: Inputs) => {
    if (!isLoaded) return

    startTransition(async () => {
      try {
        await signUp.create({
          firstName: data.firstname,
          lastName: data.lastname,
          username: data.username,
          emailAddress: data.email,
          password: data.password,
        })

        // Send email verification code
        await signUp.prepareEmailAddressVerification({
          strategy: "email_code",
        })

        toast.success("Check your email", {
          description:
            "Check your email. We sent you a 6-digit verification code.",
        })

        if (ref) {
          router.push(`/signup/verify-email?email=${data.email}&ref=${ref}`)
        } else {
          router.push(`/signup/verify-email?email=${data.email}`)
        }
      } catch (error: any) {
        let clerkErr: ClerkAPIError = JSON.parse(JSON.stringify(error, null, 2))
          .errors[0]

        console.log(error)

        toast.error("Signup Failed!", {
          description: clerkErr.longMessage,
        })
      }
    })
  }

  return (
    <form className="grid gap-4" onSubmit={handleSubmit(handleSignup)}>
      <div className="grid grid-cols-2 gap-4">
        <div className="grid gap-2">
          <Label htmlFor="first-name">First name</Label>
          <Input
            className="bg-slate-50"
            {...register("firstname", { required: true })}
            type="text"
            id="first-name"
            placeholder="John"
            required
          />
        </div>

        <div className="grid gap-2">
          <Label htmlFor="last-name">Last name</Label>
          <Input
            className="bg-slate-50"
            {...register("lastname", { required: true })}
            type="text"
            id="last-name"
            placeholder="Doe"
            required
          />
        </div>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="username">Username</Label>
        <Input
          className="bg-slate-50"
          {...register("username", { required: true })}
          type="text"
          id="username"
          placeholder="MidnightFrost23"
          required
        />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="email">Email</Label>
        <Input
          className="bg-slate-50"
          {...register("email", { required: true })}
          type="email"
          id="email"
          placeholder="m@example.com"
          required
        />
      </div>

      <div className="grid gap-2">
        <Label htmlFor="password">Password</Label>

        <section className="flex items-center relative">
          <Input
            className="bg-slate-50 pr-8"
            {...register("password", { required: true })}
            type={showPassword ? "text" : "password"}
            id="password"
            placeholder="!wP3&zM7#kD2$qS"
            required
          />

          <ViewPassword
            showPassword={showPassword}
            setShowPassword={setShowPassword}
          />
        </section>
      </div>

      <Button disabled={isLoading} type="submit" className="w-full">
        Create an account
      </Button>
    </form>
  )
}

export default SignupForm
