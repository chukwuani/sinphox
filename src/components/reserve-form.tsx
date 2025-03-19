"use client"

import Link from "next/link"
import { useState } from "react"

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
import { PRICING, PRODUCT_CATEGORIES } from "@/config"
import { useCountryCheck } from "@/hooks/use-country-check"

interface ReserveFormProps {
  productName: string
  category: string
  isGrouped?: boolean
}
const ReserveForm = ({
  productName,
  category,
  isGrouped,
}: ReserveFormProps) => {
  const { isNigeria } = useCountryCheck()
  const [computeParent, setComputeParent] = useState("")
  const [loading, setLoading] = useState(false)

  const packages = PRICING.filter((item) => item.category.id === category)
    .map((item) =>
      item.type === "direct"
        ? item.tiers.map((item) => ({ title: item.title, price: item.price }))
        : []
    )
    .flat()

  const groupedPackages = PRICING.filter(
    (item) => item.category.id === category
  )
    .map((items) =>
      items.type === "grouped"
        ? items.groups.map((item) => ({ name: item.name, tiers: item.tiers }))
        : []
    )
    .flat()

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
      packageId: "",
      message: "",
      product: productName,
    },
  })

  const onSubmit = async (data: ReserveSchema) => {
    setLoading(true)
    try {
      const apiData = isGrouped
        ? {
            firstName: data.firstName,
            lastName: data.lastName,
            email: data.email,
            package: isNigeria
              ? data.package +
                " - Number " +
                data.packageId +
                " - ₦" +
                groupedPackages
                  .find((item) => item.name === data.package)
                  ?.tiers.find((item) => item.title === data.packageId)?.price
                  .nigeria
              : data.package +
                " - Number " +
                data.packageId +
                " - $" +
                groupedPackages
                  .find((item) => item.name === data.package)
                  ?.tiers.find((item) => item.title === data.packageId)?.price
                  .international,
            product: data.product,
            packageId: data.packageId,
            country: data.country,
            message: data.message,
          }
        : {
            firstName: data.firstName,
            lastName: data.lastName,
            email: data.email,
            package: isNigeria
              ? data.package +
                " - ₦" +
                packages.find((item) => item.title === data.package)?.price
                  .nigeria
              : data.package +
                " - $" +
                packages.find((item) => item.title === data.package)?.price
                  .international,
            product: data.product,
            packageId: data.packageId,
            country: data.country,
            message: data.message,
          }

      const res = await axios.post(`/api/contact/reserve`, apiData)
      console.log(res)
      toast.success("Reservation has been made!", {
        description:
          "We've received your message and our team will get back to you shortly. We appreciate your interest!",
      })

      reset()
    } catch (err) {
      console.log({ err })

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

        {/* For Direct Packages */}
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
              {packages.map((item) => {
                return (
                  <SelectItem key={item.title} value={item.title}>
                    {item.title}
                  </SelectItem>
                )
              })}
            </SelectContent>
          </Select>
        )}

        {/* For Grouped Packages */}
        {groupedPackages && groupedPackages.length > 0 && (
          <section className="flex items-center justify-center w-full gap-4">
            <Select
              onValueChange={(newValue) => {
                setComputeParent(newValue)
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
                id="select-group-package"
              >
                <SelectValue
                  className="text-muted-foreground"
                  placeholder="Select package"
                />
              </SelectTrigger>

              <SelectContent>
                {groupedPackages.map((item) => {
                  return (
                    <SelectItem key={item.name} value={item.name}>
                      {item.name}
                    </SelectItem>
                  )
                })}
              </SelectContent>
            </Select>

            <Select
              onValueChange={(newValue) => {
                setValue("packageId", newValue)
                clearErrors("packageId")
              }}
              defaultValue={defaultValues?.packageId}
            >
              <SelectTrigger
                className={cn(
                  "bg-brand-25 border-0 h-11 text-base font-light capitalize placeholder:text-muted-foreground",
                  errors.packageId && "ring-2 !ring-destructive ring-offset-2"
                )}
                id="select-group-package-compute-id"
              >
                <SelectValue
                  className="text-muted-foreground"
                  placeholder="Compute ID"
                />
              </SelectTrigger>

              <SelectContent>
                {groupedPackages
                  .find((item) => item.name === computeParent)
                  ?.tiers.map((item) => {
                    return (
                      <SelectItem key={item.title} value={item.title}>
                        {item.title}
                      </SelectItem>
                    )
                  })}
              </SelectContent>
            </Select>
          </section>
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
