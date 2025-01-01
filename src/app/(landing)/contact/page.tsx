"use client"

import Link from "next/link"
import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export default function Component() {
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsSubmitting(true)
    // Add your form submission logic here
    setTimeout(() => setIsSubmitting(false), 1000)
  }

  return (
    <div className="w-full min-h-screen bg-background p-6 lg:p-12 flex items-center justify-center">
      <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-12 items-start">
        <div className="space-y-12">
          <div className="space-y-6">
            <h1 className="text-5xl font-normal tracking-tight">
              How can we help you?
            </h1>
            <p className="mt-6 text-lg font-san font-light text-muted-foreground max-w-prose text-pretty">
              Whether you have a question, feedback, or just want to say hello,
              feel free to reach out. Our team is here to help and will get back
              to you as soon as possible.
            </p>
          </div>

          <div className="space-y-6">
            <div className="space-y-1">
              <h3 className="text-xl">Support</h3>
              <a
                href="mailto:support@sinphox.cloud"
                className="text-muted-foreground font-light"
              >
                support@sinphox.cloud
              </a>
            </div>
            <div className="space-y-1">
              <h3 className="text-xl">Sales</h3>
              <a
                href="mailto:sales@sinphox.cloud"
                className="text-muted-foreground font-light"
              >
                sales@sinphox.cloud
              </a>
            </div>
          </div>
        </div>

        <div className="bg-background border border-border rounded-3xl p-8">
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
              placeholder="Email"
              required
            />
            <Input
              className="bg-brand-25 border-0"
              placeholder="Topic"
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
              {isSubmitting ? "Submitting..." : "Submit"}
            </Button>
            <p className="text-sm text-muted-foreground font-light">
              By pressing submit you agree to the Ripple{" "}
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
    </div>
  )
}
