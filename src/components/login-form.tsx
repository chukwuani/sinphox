"use client"

import { useState, useTransition } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import ViewPassword from "@/components/view-password"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

import { toast } from "sonner"

import { z } from "zod"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useSignIn } from "@clerk/nextjs"

const loginSchema = z.object({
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

type Inputs = z.infer<typeof loginSchema>

const LoginForm = () => {
  const router = useRouter()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Inputs>({
    resolver: zodResolver(loginSchema),
    mode: "onChange",
    reValidateMode: "onChange",
    defaultValues: {
      email: "",
      password: "",
    },
  })

  const { isLoaded, signIn, setActive } = useSignIn()

  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, startTransition] = useTransition()

  const handleLogin = (form: Inputs) => {
    if (!isLoaded) return

    startTransition(async () => {
      try {
        const result = await signIn.create({
          identifier: form.email,
          password: form.password,
        })

        if (result.status === "complete") {
          await setActive({ session: result.createdSessionId })

          toast.success("Welcome Back!", {
            description: "You've successfully logged in. Let's get started!",
          })

          router.push("/dashboard")
        } else {
          /*Investigate why the login hasn't completed */
          console.log(result)
        }
      } catch (error: any) {
        console.log(error)

        toast.error("Login Failed!", {
          description: JSON.stringify(error, null, 2),
        })
      }
    })
  }

  return (
    <form onSubmit={handleSubmit(handleLogin)} className="grid gap-4">
      <div className="grid gap-2">
        <Label htmlFor="email">Email</Label>
        <Input
          className="bg-slate-50 border-0"
          {...register("email", { required: true })}
          id="email"
          type="email"
          placeholder="m@example.com"
          required
        />
      </div>

      <div className="grid gap-2">
        <div className="flex items-center">
          <Label htmlFor="password">Password</Label>
          <Link
            href="/forgot-password"
            className="ml-auto inline-block text-xs underline"
          >
            Forgot your password?
          </Link>
        </div>

        <section className="flex items-center relative">
          <Input
            className="bg-slate-50 border-0 pr-8"
            {...register("password", { required: true })}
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

      <Button disabled={isLoading} type="submit" className="w-full">
        Login
      </Button>
    </form>
  )
}
export default LoginForm
