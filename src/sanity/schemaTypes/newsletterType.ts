import { UserIcon } from "@sanity/icons"
import { defineField, defineType, StringOptions } from "sanity"

export const newsletterType = defineType({
  name: "newsletter",
  title: "Newsletter",
  type: "document",
  icon: UserIcon,
  fields: [
    defineField({
      name: "email",
      type: "string",
      validation: (Rule) => Rule.required().email(),
      options: {},
    }),
    defineField({
      name: "subscriptionDate",
      initialValue: new Date().toISOString(),
      type: "datetime",
    }),
    defineField({
      name: "isActive",
      type: "boolean",
      initialValue: true,
    }),
  ],
})
