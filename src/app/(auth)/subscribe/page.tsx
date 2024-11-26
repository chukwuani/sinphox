"use client"

import { useState } from "react"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

import { Group, NumberField, Input as AriaInput } from "react-aria-components"

export default function SubscriptionPage() {
  const [selectedPlan, setSelectedPlan] = useState("")
  const [amount, setAmount] = useState("")
  const [referralCode, setReferralCode] = useState("")

  const plans = [
    { id: "basic", name: "Basic Plan", price: "$9.99/month" },
    { id: "pro", name: "Pro Plan", price: "$19.99/month" },
    { id: "enterprise", name: "Enterprise Plan", price: "Custom" },
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Here you would typically handle the form submission,
    // such as sending the data to an API
    console.log("Submitted:", { selectedPlan, amount, referralCode })
  }

  return (
    <div className="h-screen flex items-center justify-center px-6">
      <Card className="mx-auto w-[400px] max-w-md z-10 bg-white border border-border rounded-3xl shadow-none">
        <CardHeader>
          <CardTitle className="text-xl">
            Choose Your Subscription Plan
          </CardTitle>
          <CardDescription>
            Select a plan that suits your needs and budget
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit}>
            <div className="space-y-6">
              <div className="relative rounded-lg border border-input bg-background shadow-sm shadow-black/5 transition-shadow focus-within:border-ring focus-within:outline-none focus-within:ring-[3px] focus-within:ring-ring/20 has-[:disabled]:cursor-not-allowed has-[:disabled]:opacity-50 [&:has(input:is(:disabled))_*]:pointer-events-none">
                <label
                  htmlFor="select-29"
                  className="block px-3 pt-2 text-xs font-medium text-foreground"
                >
                  Plans
                </label>
                <Select>
                  <SelectTrigger
                    id="select-29"
                    className="border-none bg-transparent shadow-none focus:ring-0 focus:ring-offset-0"
                  >
                    <SelectValue placeholder="Select plan" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="s1">Basic</SelectItem>
                    <SelectItem value="s2">Master</SelectItem>
                    <SelectItem value="s3">Super</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="input-13">Amount</Label>
                <div className="relative">
                  <NumberField minValue={0} defaultValue={50}>
                    <Group className="relative inline-flex w-full items-center overflow-hidden whitespace-nowrap rounded-lg text-sm shadow-sm shadow-black/5 transition-shadow data-[focus-within]:border-ring data-[disabled]:opacity-50 data-[focus-within]:outline-none data-[focus-within]:ring-[3px] data-[focus-within]:ring-ring/20">
                      <AriaInput className="peer pe-12 ps-6 bg-slate-50 !border-0 w-full grow bg-background px-3 py-2 text-left tabular-nums text-foreground focus:outline-none h-11" />
                    </Group>
                  </NumberField>

                  <span className="pointer-events-none absolute inset-y-0 start-0 flex items-center justify-center ps-3 text-sm text-muted-foreground peer-disabled:opacity-50">
                    $
                  </span>
                  <span className="pointer-events-none absolute inset-y-0 end-0 flex items-center justify-center pe-3 text-sm text-muted-foreground peer-disabled:opacity-50">
                    USD
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between gap-1">
                  <Label htmlFor="input-04" className="leading-6">
                    Referral code
                  </Label>
                  <span className="text-sm text-muted-foreground">
                    Optional
                  </span>
                </div>
                <Input
                  className="bg-slate-50 border-0"
                  id="input-04"
                  placeholder="Code"
                  type="text"
                />
              </div>
            </div>
          </form>
        </CardContent>

        <CardFooter>
          <Button type="submit" className="w-full" onClick={handleSubmit}>
            Subscribe Now
          </Button>
        </CardFooter>
      </Card>

      <img
        src={"/noodle.png"}
        alt="Star Image"
        width={360}
        className="absolute left-[0px] -top-[137px]"
      />
      <img
        src={"/pyramid.png"}
        alt="Spring Image"
        width={360}
        className="absolute right-[0px] -bottom-[137px]"
      />
    </div>
  )
}
