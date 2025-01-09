"use client"

import { useState } from "react"
import Link from "next/link"

import { zodResolver } from "@hookform/resolvers/zod"
import axios, { AxiosError } from "axios"
import { useForm } from "react-hook-form"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

import { contactSalesSchema, ContactSalesSchema } from "@/lib/contact-validator"
import { cn, unknownError } from "@/utils"

const ContactForm = () => {
  const [loading, setLoading] = useState(false)

  const {
    register,
    setValue,
    handleSubmit,
    reset,
    formState: { errors },
    clearErrors,
  } = useForm<ContactSalesSchema>({
    resolver: zodResolver(contactSalesSchema),
    mode: "onChange",
    reValidateMode: "onChange",
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      topic: "",
      message: "",
    },
  })

  const onSubmit = async (data: ContactSalesSchema) => {
    setLoading(true)
    try {
      const res = await axios.post(`/api/contact/sales`, {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        topic: data.topic,
        message: data.message,
      })

      toast.success("Thanks for Reaching Out!", {
        description:
          "We've received your message and the sales team will get back to you shortly. We appreciate your interest!",
      })

      reset()
    } catch (err) {
      if (err instanceof AxiosError) {
        switch (err.status) {
          case 400:
            toast.error("Error", { description: "Invalid input." })
            break
          default:
            toast.error("Oops, Something Went Wrong", {
              description: unknownError,
            })
        }
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-background border border-border rounded-3xl p-8">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <Input
            {...register("firstName", { required: true })}
            onChange={(e) => {
              setValue("firstName", e.target.value)
              clearErrors("firstName")
            }}
            placeholder="First name"
            className={cn(
              "flex-1 font-san bg-brand-25 border-0",
              errors.firstName && "ring-2 !ring-destructive ring-offset-2"
            )}
            required
          />
          <Input
            {...register("lastName", { required: true })}
            onChange={(e) => {
              setValue("lastName", e.target.value)
              clearErrors("lastName")
            }}
            className={cn(
              "flex-1 font-san bg-brand-25 border-0",
              errors.lastName && "ring-2 !ring-destructive ring-offset-2"
            )}
            placeholder="Last name"
            required
          />
        </div>
        <Input
          {...register("email")}
          onChange={(e) => {
            setValue("email", e.target.value)
            clearErrors("email")
          }}
          type="email"
          placeholder="Email"
          className={cn(
            "flex-1 font-san bg-brand-25 border-0",
            errors.email && "ring-2 !ring-destructive ring-offset-2"
          )}
          required
        />
        <Input
          {...register("topic", { required: true })}
          onChange={() => clearErrors("topic")}
          placeholder="Topic"
          className={cn(
            "flex-1 font-san bg-brand-25 border-0",
            errors.topic && "ring-2 !ring-destructive ring-offset-2"
          )}
          required
        />
        <Textarea
          {...register("message")}
          onChange={() => clearErrors("message")}
          className={cn(
            "flex-1 font-san min-h-[150px] bg-brand-25 border-0 text-base",
            errors.message && "ring-2 !ring-destructive ring-offset-2"
          )}
          placeholder="Message"
        />
        <Button className="w-32 rounded-full" type="submit" disabled={loading}>
          {loading ? "Submitting..." : "Submit"}
        </Button>
        <p className="text-sm text-muted-foreground font-light">
          By pressing submit you agree to the Sinphox{" "}
          <Link href="/terms" className="underline">
            Terms of Service
          </Link>{" "}
          and{" "}
          <Link href="/privacy" className="underline">
            Privacy Policy
          </Link>
          .
        </p>
      </form>
    </div>
  )
}

export default ContactForm
