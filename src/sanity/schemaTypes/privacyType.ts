import { DocumentTextIcon } from "@sanity/icons"
import { defineField, defineType } from "sanity"

export const privacyType = defineType({
  name: "privacy",
  title: "Privacy",
  type: "document",
  icon: DocumentTextIcon,
  fields: [
    defineField({
      name: "title",
      type: "string",
    }),
    defineField({
      name: "body",
      type: "blockContent",
    }),
    defineField({
      name: "publishedAt",
      type: "datetime",
    }),
  ],
  preview: {
    select: {
      title: "title",
      publishedAt: "publishedAt",
    },
  },
})
