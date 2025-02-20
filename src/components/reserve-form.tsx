"use client"

import Link from "next/link"
import { useEffect, useState } from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { toast } from "sonner"
import axios, { AxiosError } from "axios"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { reserveSchema, ReserveSchema } from "@/lib/contact-validator"
import { cn, unknownError } from "@/utils"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select"
import { useFeaturesStore } from "@/store/useFeatures"

interface ReserveFormProps {
  productName: string
  packages?: string[]
}
const ReserveForm = ({ productName, packages }: ReserveFormProps) => {
  const [loading, setLoading] = useState(false)
  const { specs } = useFeaturesStore((state) => state)

  // useEffect(() => {
  //   console.log(specs)
  // }, [specs])

  const {
    register,
    setValue,
    handleSubmit,
    reset,
    formState: { errors, defaultValues },
    clearErrors,
  } = useForm<ReserveSchema>({
    resolver: zodResolver(reserveSchema),
    mode: "onChange",
    reValidateMode: "onChange",
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      country: "",
      package: "",
      message: "",
      product: productName,
    },
  })

  const onSubmit = async (data: ReserveSchema) => {
    setLoading(true)
    try {
      const res = await axios.post(`/api/contact/reserve`, {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        package: data.package,
        product: data.product,
        country: data.country,
        message: data.message,
      })

      toast.success("Reservation has been made!", {
        description:
          "We've received your message and our team will get back to you shortly. We appreciate your interest!",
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
    <div className="bg-background border border-border rounded-3xl p-8 z-10">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <Input
            {...register("firstName", { required: true })}
            onChange={(e) => {
              setValue("firstName", e.target.value)
              clearErrors("firstName")
            }}
            className={cn(
              "bg-brand-25 border-0",
              errors.firstName && "ring-2 !ring-destructive ring-offset-2"
            )}
            placeholder="First name"
            required
          />

          <Input
            {...register("lastName", { required: true })}
            onChange={(e) => {
              setValue("lastName", e.target.value)
              clearErrors("lastName")
            }}
            className={cn(
              "bg-brand-25 border-0",
              errors.lastName && "ring-2 !ring-destructive ring-offset-2"
            )}
            placeholder="Last name"
            required
          />
        </div>

        <Input
          {...register("email", { required: true })}
          onChange={(e) => {
            setValue("email", e.target.value)
            clearErrors("email")
          }}
          className={cn(
            "bg-brand-25 border-0",
            errors.email && "ring-2 !ring-destructive ring-offset-2"
          )}
          type="email"
          placeholder="Business Email"
          required
        />

        <Input
          {...register("country", { required: true })}
          onChange={(e) => {
            setValue("country", e.target.value)
            clearErrors("country")
          }}
          className={cn(
            "bg-brand-25 border-0",
            errors.country && "ring-2 !ring-destructive ring-offset-2"
          )}
          placeholder="Country"
          required
        />

        {packages && packages.length > 0 && (
          <Select
            onValueChange={(newValue) => {
              setValue("package", newValue)
              clearErrors("package")
            }}
            defaultValue={defaultValues?.package}
          >
            <SelectTrigger
              className={cn(
                "bg-brand-25 border-0 h-11 text-base font-light capitalize placeholder:text-muted-foreground",
                errors.package && "ring-2 !ring-destructive ring-offset-2"
              )}
              id="select-package"
            >
              <SelectValue
                className="text-muted-foreground"
                placeholder="Select package"
              />
            </SelectTrigger>

            <SelectContent>
              {packages.map((item) => (
                <SelectItem key={item} className="capitalize" value={item}>
                  {item}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}

        <Textarea
          {...register("message")}
          onChange={(e) => {
            setValue("message", e.target.value)
            clearErrors("message")
          }}
          className={cn(
            "min-h-[150px] bg-brand-25 border-0 text-base",
            errors.message && "ring-2 !ring-destructive ring-offset-2"
          )}
          placeholder="Message (optional)"
        />
        <Button className="w-32 rounded-full" type="submit" disabled={loading}>
          {loading ? "Submitting..." : "Reserve now"}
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

export default ReserveForm
