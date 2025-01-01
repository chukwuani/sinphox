"use client"

import Link from "next/link"
import { useState } from "react"

import { Button, buttonVariants } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

import { cn } from "@/utils"
import { Icons } from "@/components/icons"

export default function Component() {
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsSubmitting(true)
    // Add your form submission logic here
    setTimeout(() => setIsSubmitting(false), 1000)
  }

  return (
    <div className="relative w-full min-h-screen bg-background p-6 lg:p-12 flex items-center justify-center overflow-hidden">
      <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-12 items-start z-10">
        <div className="space-y-12">
          <div className="space-y-6">
            <h1 className="text-5xl font-normal tracking-tight">
              Experience worry-free WordPress hosting backed by experts.
            </h1>
            <p className="mt-6 text-lg font-san font-light text-muted-foreground max-w-prose text-pretty">
              Experience enterprise-grade WordPress hosting with automatic
              updates, daily backups, and dedicated security monitoring. Backed
              by WordPress experts and engineered for peak performance, all your
              hosting needs are covered in one powerful platform.
            </p>
          </div>

          <div className="space-y-6">
            <Link
              href="/pricing"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "inline-flex text-lg font-normal rounded-full"
              )}
            >
              View Pricing
            </Link>
          </div>
        </div>

        <div className="bg-background border border-border rounded-3xl p-8 z-10">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Input
                className="bg-brand-25 border-0"
                placeholder="First name"
                required
              />
              <Input
                className="bg-brand-25 border-0"
                placeholder="Last name"
                required
              />
            </div>
            <Input
              className="bg-brand-25 border-0"
              type="email"
              placeholder="Business Email"
              required
            />
            <Input
              className="bg-brand-25 border-0"
              placeholder="Country"
              required
            />
            <Textarea
              className="min-h-[150px] bg-brand-25 border-0 text-base"
              placeholder="Message"
              required
            />
            <Button
              className="w-32 rounded-full"
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Submitting..." : "Reserve now"}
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
      </div>

      <Icons.wordpress className="absolute right-0 scale-150 rotate-45 opacity-10 lg:opacity-50 size-[500px]" />
    </div>
  )
}
