import Link from "next/link"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import SubscribeForm from "@/components/subscribe-form"

export default function SubscriptionPage() {
  return (
    <div className="h-screen flex items-center justify-center px-6">
      <Card className="mx-auto w-md max-w-md z-10 bg-white border border-border rounded-3xl shadow-none">
        <CardHeader>
          <CardTitle className="text-xl">
            Choose Your Subscription Plan
          </CardTitle>
          <CardDescription>
            Select a plan that suits your needs and budget
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div className="grid gap-4">
            <SubscribeForm />
          </div>
          {/* <form onSubmit={handleSubmit}>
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
                      <AriaInput className="peer pe-12 ps-6 bg-slate-50 border-border border w-full grow bg-background px-3 py-2 text-left tabular-nums text-foreground focus:outline-none h-11" />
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
                  className="bg-slate-50"
                  id="input-04"
                  placeholder="Code"
                  type="text"
                />
              </div>
              <Button type="submit" className="w-full" onClick={handleSubmit}>
                Subscribe Now
              </Button>
            </div>
          </form> */}

          <p className="mt-4 text-center max-w-[260px] mx-auto items-center text-xs text-muted-foreground">
            By creating an account you agree to the Sinphox{" "}
            <Link href="/terms" className="underline">
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link href="/privacy" className="underline">
              Privacy Policy
            </Link>
            .
          </p>
        </CardContent>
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
