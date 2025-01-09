import { ArchiveIcon } from "@sanity/icons"
import { defineField, defineType } from "sanity"

export const reservationType = defineType({
  name: "reservation",
  title: "Reservation",
  type: "document",
  icon: ArchiveIcon,
  fields: [
    defineField({
      name: "status",
      title: "Status",
      type: "string",
      options: {
        list: [
          { title: "New", value: "new" },
          { title: "In Progress", value: "in_progress" },
          { title: "Completed", value: "completed" },
          { title: "Cancelled", value: "cancelled" },
        ],
      },
      initialValue: "new",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "firstName",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "lastName",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "email",
      type: "string",
      validation: (Rule) => Rule.required().email(),
    }),
    defineField({
      name: "package",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "product",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "country",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "message",
      type: "text",
    }),
  ],
  preview: {
    select: {
      title: "package",
      subtitle: "status",
      country: "country",
    },
  },
})
