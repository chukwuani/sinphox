import * as z from "zod"

export const contactSalesSchema = z.object({
  firstName: z
    .string()
    .min(1, { message: "Must be 1 or more characters long" }),
  lastName: z.string().min(1, { message: "Must be 1 or more characters long" }),
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  topic: z.string().min(5, { message: "Must be 5 or more characters long" }),
  message: z
    .string()
    .min(10, { message: "Must be 10 or more characters long" }),
})

export type ContactSalesSchema = z.infer<typeof contactSalesSchema>

export const reserveSchema = z.object({
  firstName: z
    .string()
    .min(1, { message: "Must be 1 or more characters long" }),
  lastName: z.string().min(1, { message: "Must be 1 or more characters long" }),
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  country: z.string().min(1, { message: "Must be 1 or more characters long" }),
  package: z.string().min(1, { message: "Must be 1 or more characters long" }),
  packageId: z.string().optional(),
  product: z.string().min(1, { message: "Must be 1 or more characters long" }),
  message: z.string().optional(),
})

export type ReserveSchema = z.infer<typeof reserveSchema>
