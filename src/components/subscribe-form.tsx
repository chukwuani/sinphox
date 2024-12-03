"use client"

import { useTransition } from "react"
import { useRouter, useSearchParams } from "next/navigation"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  NumberField,
  Input as AriaInput,
  FieldError,
} from "react-aria-components"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "./ui/form"

import axios from "axios"
import { toast } from "sonner"
import { useForm, Controller } from "react-hook-form"

import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { PRICING_TIERS } from "@/config"
import { unknownError } from "@/utils"

const subscribeSchema = z.object({
  plan: z.enum(["Basic", "Master", "Super"]),
  amount: z
    .number({
      message: "Please enter an amount",
    })
    .min(50),
  refCode: z.string(),
})

type Inputs = z.infer<typeof subscribeSchema>

const SubscribeForm = () => {
  const router = useRouter()
  const params = useSearchParams()

  const [isLoading, startTransition] = useTransition()

  const validateAmount = (
    planTitle: "Basic" | "Master" | "Super",
    amount: number
  ) => {
    const plan = PRICING_TIERS.find((tier) => tier.title === planTitle)
    if (!plan) return "Please select a plan"

    const numAmount = Number(amount)
    if (isNaN(numAmount)) return "Please enter a valid number"
    if (numAmount < plan.minDeposit)
      return `Minimum investment for ${planTitle} plan is $${plan.minDeposit.toLocaleString()}`
    if (numAmount > plan.maxDeposit)
      return `Maximum investment for ${planTitle} plan is $${plan.maxDeposit.toLocaleString()}`

    return ""
  }

  const form = useForm<Inputs>({
    resolver: zodResolver(subscribeSchema),
    mode: "onChange",
    reValidateMode: "onChange",
    defaultValues: {
      plan: "Basic",
      amount: 50,
      refCode: params.get("ref") ?? "",
    },
  })

  const handleSubscription = (data: Inputs) => {
    const validationError = validateAmount(data.plan, data.amount)

    if (validationError) {
      toast.error("Request Failed!", {
        description: validationError,
      })

      return
    }

    startTransition(async () => {
      try {
        const res = await axios({
          method: "POST",
          url: "/api/v1/deposit",
          data: {
            amount: data.amount,
            planName: data.plan,
            referralCode: data.refCode,
          },
        })

        console.log(res)

        router.push(res.data.url)
      } catch (error: any) {
        console.log(error)

        toast.error("Subscription Failed!", {
          description: unknownError,
        })
      }
    })
  }

  return (
    <Form {...form}>
      <form
        className="grid gap-4"
        onSubmit={form.handleSubmit(handleSubscription)}
      >
        <div className="grid grid-cols-2 gap-4">
          <FormField
            control={form.control}
            name="plan"
            render={({ field }) => (
              <FormItem className="grid gap-2">
                <FormLabel htmlFor="plan">Plan</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  <FormControl>
                    <SelectTrigger id="plan" className="bg-slate-50 h-11">
                      <SelectValue placeholder="Select plan" />
                    </SelectTrigger>
                  </FormControl>

                  <SelectContent>
                    <SelectItem value="Basic">Basic</SelectItem>
                    <SelectItem value="Master">Master</SelectItem>
                    <SelectItem value="Super">Super</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="refCode"
            render={({ field }) => (
              <FormItem className="grid gap-2">
                <FormLabel>Referral Code</FormLabel>
                <FormControl>
                  <Input
                    className="bg-slate-50"
                    placeholder="MidnightFrost23"
                    {...field}
                  />
                </FormControl>

                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <div className="grid gap-2">
          <Label htmlFor="amount">Amount</Label>

          <div className="relative">
            <Controller
              control={form.control}
              name="amount"
              rules={{ required: "Amount is required." }}
              render={({
                field: { name, value, onChange, onBlur, ref },
                fieldState: { invalid, error },
              }) => (
                <NumberField
                  minValue={0}
                  defaultValue={50}
                  name={name}
                  value={value}
                  onChange={onChange}
                  onBlur={onBlur}
                  isRequired
                  validationBehavior="aria"
                  isInvalid={invalid}
                >
                  <AriaInput
                    ref={ref}
                    id="amount"
                    required
                    className="peer pe-12 ps-6 bg-slate-50 rounded-md border-input border w-full grow bg-background px-3 py-2 text-left tabular-nums text-foreground focus:outline-none h-11"
                  />
                  <FieldError>{error?.message}</FieldError>
                </NumberField>
              )}
            />

            <span className="pointer-events-none absolute inset-y-0 start-0 flex items-center justify-center ps-3 text-sm text-muted-foreground peer-disabled:opacity-50">
              $
            </span>
            <span className="pointer-events-none absolute inset-y-0 end-0 flex items-center justify-center pe-3 text-sm text-muted-foreground peer-disabled:opacity-50">
              USD
            </span>
          </div>
        </div>

        <Button disabled={isLoading} type="submit" className="w-full">
          Checkout
        </Button>
      </form>
    </Form>
  )
}

export default SubscribeForm
