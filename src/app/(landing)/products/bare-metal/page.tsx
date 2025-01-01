"use client"

import Link from "next/link"
import { useState } from "react"

import { Button, buttonVariants } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

import { cn } from "@/utils"

export default function Component() {
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsSubmitting(true)
    // Add your form submission logic here
    setTimeout(() => setIsSubmitting(false), 1000)
  }

  return (
    <div className="w-full min-h-screen bg-background p-6 lg:p-12 flex items-center justify-center relative overflow-hidden">
      <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-12 items-start z-10">
        <div className="space-y-12">
          <div className="space-y-6">
            <h1 className="text-5xl font-normal tracking-tight">
              Full Access to Dedicated Hardware in the Cloud
            </h1>
            <p className="mt-6 text-lg font-san font-light text-muted-foreground max-w-prose text-pretty">
              Stay in full control of your environment with high performance
              single-tenant dedicated servers, accelerated by AMD and NVIDIA
              GPUs and high-performance CPUs from AMD and Intel.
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

      <svg
        width="279"
        height="439"
        viewBox="0 0 279 439"
        className="absolute right-0 scale-150 rotate-12 opacity-10 lg:opacity-50"
        fill="green"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M1.215-33.737c0-.213.035-.431.105-.641.241-.723.858-1.187 1.573-1.187H276.11c.712 0 1.331.467 1.573 1.187.256.764.029 1.609-.547 2.087L197.194 39.42a1.56 1.56 0 0 1-1.076.446H82.888a1.54 1.54 0 0 1-1.076-.446L1.87-32.29c-.42-.344-.652-.886-.652-1.446zm273.019.68H4.769l78.494 70.41h112.48z"
          fill="green"
        ></path>
        <path
          d="M1.82 22.487q0-.272.073-.545c.213-.773.855-1.292 1.605-1.292h272.004c.748 0 1.393.52 1.605 1.292.221.81-.069 1.656-.712 2.084l-79.291 58.538a1.5 1.5 0 0 1-.968.356H82.865c-.355 0-.692-.126-.965-.353L2.609 24.03c-.5-.332-.788-.915-.788-1.54zm271.525.673H5.655l77.547 57.25h112.599z"
          fill="green"
        ></path>
        <path
          d="M2.425 78.713q-.002-.224.049-.452c.18-.834.837-1.393 1.631-1.393h270.792c.793 0 1.448.56 1.631 1.393.189.866-.178 1.705-.893 2.076l-78.654 45.382a1.5 1.5 0 0 1-.823.253H82.847c-.294 0-.582-.09-.823-.253L3.37 80.337c-.59-.304-.943-.93-.943-1.624zm269.858.665H6.719l76.41 44.087 112.744.001 76.41-44.091z"
          fill="green"
        ></path>
        <path
          d="M3.03 134.925q0-.171.03-.347c.145-.88.825-1.493 1.651-1.493h269.582c.826 0 1.503.616 1.652 1.493.151.907-.303 1.767-1.085 2.061l-78.041 32.238c-.2.096-.418.149-.639.149H82.828c-.221 0-.442-.05-.64-.149l-78.04-32.238c-.681-.26-1.114-.945-1.114-1.714zm267.794.667H8.18l74.86 30.924h112.925z"
          fill="green"
        ></path>
        <path
          d="M3.635 191.148q0-.127.015-.259c.11-.921.81-1.589 1.666-1.589h268.372c.855 0 1.556.668 1.666 1.589.114.968-.424 1.825-1.291 2.04l-77.488 19.106c-.122.029-.25.047-.375.047H82.804a1.5 1.5 0 0 1-.375-.047L4.94 192.929c-.785-.192-1.306-.921-1.306-1.778zm264.488.662H10.884l72.033 17.762h113.169l72.034-17.762zm5.344-1.318h-.003z"
          fill="green"
        ></path>
        <path
          d="M1.233 471.24c0-.563.233-1.102.651-1.449l79.925-71.703c.291-.282.68-.446 1.08-.446h113.226c.405 0 .785.158 1.079.446l79.922 71.7c.579.478.803 1.329.547 2.093-.242.723-.861 1.19-1.576 1.19L2.911 473.07c-.715 0-1.332-.466-1.576-1.189a2 2 0 0 1-.105-.644zm82.027-71.088L4.775 470.563h269.451l-78.486-70.411z"
          fill="green"
        ></path>
        <path
          d="M1.843 415.013c0-.624.287-1.21.788-1.542l79.267-58.529a1.5 1.5 0 0 1 .969-.356h113.267c.355 0 .692.126.969.356l79.267 58.529c.646.429.94 1.274.716 2.09-.213.776-.858 1.295-1.608 1.295H3.523c-.75 0-1.395-.522-1.608-1.295a2 2 0 0 1-.072-.548M83.2 357.096l-77.535 57.25h267.669l-77.535-57.25z"
          fill="green"
        ></path>
        <path
          d="M2.451 358.79c0-.697.352-1.324.945-1.63l78.626-45.37c.244-.166.532-.254.825-.254H196.16c.294 0 .581.09.826.254l78.622 45.37c.718.371 1.084 1.213.895 2.082-.183.836-.837 1.396-1.634 1.396H4.135c-.794 0-1.45-.563-1.634-1.396a2.2 2.2 0 0 1-.05-.452m80.678-44.744L6.732 358.134h265.54l-76.398-44.088z"
          fill="green"
        ></path>
        <path
          d="M3.062 302.578c0-.776.433-1.461 1.116-1.72l78.006-32.229c.2-.097.419-.149.643-.149h113.352c.221 0 .442.05.639.149l78.006 32.229c.782.297 1.242 1.157 1.088 2.067-.149.88-.829 1.498-1.655 1.498H4.745c-.826 0-1.506-.615-1.654-1.498a2 2 0 0 1-.03-.347m79.977-31.588L8.19 301.913h262.621l-74.848-30.923z"
          fill="green"
        ></path>
        <path
          d="M3.67 246.352c0-.86.52-1.589 1.309-1.784l77.447-19.097a1.6 1.6 0 0 1 .376-.047h113.395q.193 0 .378.047l77.445 19.097c.866.212 1.413 1.072 1.294 2.046-.111.921-.814 1.592-1.669 1.592H5.354c-.858 0-1.559-.671-1.67-1.592a2 2 0 0 1-.014-.262m79.248-18.418-72.033 17.762H268.12l-72.033-17.762zm.113-.029h-.009z"
          fill="green"
        ></path>
        <defs>
          <linearGradient
            id="a"
            x1="139.501"
            y1="-35.565"
            x2="139.501"
            y2="39.866"
            gradientUnits="userSpaceOnUse"
          >
            <stop stop-color="#007BFC"></stop>
            <stop offset="1" stop-color="#007BFC" stop-opacity="0"></stop>
          </linearGradient>
          <linearGradient
            id="b"
            x1="139.501"
            y1="20.65"
            x2="139.501"
            y2="82.92"
            gradientUnits="userSpaceOnUse"
          >
            <stop stop-color="#007BFC"></stop>
            <stop offset="1" stop-color="#007BFC" stop-opacity="0"></stop>
          </linearGradient>
          <linearGradient
            id="c"
            x1="139.501"
            y1="76.868"
            x2="139.501"
            y2="125.972"
            gradientUnits="userSpaceOnUse"
          >
            <stop stop-color="#007BFC"></stop>
            <stop offset="1" stop-color="#007BFC" stop-opacity="0"></stop>
          </linearGradient>
          <linearGradient
            id="d"
            x1="139.502"
            y1="133.085"
            x2="139.502"
            y2="169.026"
            gradientUnits="userSpaceOnUse"
          >
            <stop stop-color="#007BFC"></stop>
            <stop offset="1" stop-color="#007BFC" stop-opacity="0"></stop>
          </linearGradient>
          <linearGradient
            id="e"
            x1="139.502"
            y1="189.3"
            x2="139.502"
            y2="212.082"
            gradientUnits="userSpaceOnUse"
          >
            <stop stop-color="#007BFC"></stop>
            <stop offset="1" stop-color="#007BFC" stop-opacity="0"></stop>
          </linearGradient>
          <linearGradient
            id="f"
            x1="139.499"
            y1="397.642"
            x2="139.499"
            y2="473.07"
            gradientUnits="userSpaceOnUse"
          >
            <stop stop-color="#007BFC" stop-opacity="0"></stop>
            <stop offset="1" stop-color="#007BFC"></stop>
          </linearGradient>
          <linearGradient
            id="g"
            x1="139.501"
            y1="354.586"
            x2="139.501"
            y2="416.856"
            gradientUnits="userSpaceOnUse"
          >
            <stop stop-color="#007BFC" stop-opacity="0"></stop>
            <stop offset="1" stop-color="#007BFC"></stop>
          </linearGradient>
          <linearGradient
            id="h"
            x1="139.502"
            y1="311.536"
            x2="139.502"
            y2="360.638"
            gradientUnits="userSpaceOnUse"
          >
            <stop stop-color="#007BFC" stop-opacity="0"></stop>
            <stop offset="1" stop-color="#007BFC"></stop>
          </linearGradient>
          <linearGradient
            id="i"
            x1="139.502"
            y1="268.48"
            x2="139.502"
            y2="304.423"
            gradientUnits="userSpaceOnUse"
          >
            <stop stop-color="#007BFC" stop-opacity="0"></stop>
            <stop offset="1" stop-color="#007BFC"></stop>
          </linearGradient>
          <linearGradient
            id="j"
            x1="139.5"
            y1="225.424"
            x2="139.5"
            y2="248.206"
            gradientUnits="userSpaceOnUse"
          >
            <stop stop-color="#007BFC" stop-opacity="0"></stop>
            <stop offset="1" stop-color="#007BFC"></stop>
          </linearGradient>
        </defs>
      </svg>
    </div>
  )
}
