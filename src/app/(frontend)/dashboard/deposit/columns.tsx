"use client"

import { ColumnDef } from "@tanstack/react-table"
import { Deposit } from "@prisma/client"

import { DataTableColumnHeader } from "@/components/data-table-column-header"
import { currencyFormatter, dateFormatter } from "@/utils"

import { CheckCircle, Circle, CircleOff, HelpCircle, Timer } from "lucide-react"

export const statuses = [
  {
    value: "ACTIVE",
    label: "Active",
    icon: Circle,
  },
  {
    value: "PENDING",
    label: "Pending",
    icon: Timer,
  },
  {
    value: "COMPLETED",
    label: "Completed",
    icon: CheckCircle,
  },
  {
    value: "CANCELLED",
    label: "Cancelled",
    icon: CircleOff,
  },
]

export const columns: ColumnDef<Deposit>[] = [
  {
    accessorKey: "id",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Task" />
    ),
    cell: ({ row }) => (
      <div className="w-[80px] truncate">{row.getValue("id")}</div>
    ),
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: "amount",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Amount" />
    ),
    cell: ({ row }) => {
      return (
        <div className="flex space-x-2">
          <span className="max-w-[500px] truncate font-medium">
            {currencyFormatter.format(row.getValue("amount"))}
          </span>
        </div>
      )
    },
  },
  {
    accessorKey: "payment",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Payment" />
    ),
    cell: ({ row }) => {
      return (
        <div className="flex space-x-2">
          <span className="max-w-[500px] truncate font-medium">Card</span>
        </div>
      )
    },
  },
  {
    accessorKey: "status",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Status" />
    ),
    cell: ({ row }) => {
      const status = statuses.find(
        (status) => status.value === row.getValue("status")
      )

      if (!status) {
        return null
      }

      return (
        <div className="flex w-[100px] items-center">
          {status.icon && (
            <status.icon className="mr-2 h-4 w-4 text-muted-foreground" />
          )}
          <span>{status.label}</span>
        </div>
      )
    },
    filterFn: (row, id, value) => {
      return value.includes(row.getValue(id))
    },
  },
  {
    accessorKey: "date",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Date" />
    ),
    cell: ({ row }) => {
      return (
        <div className="flex space-x-2">
          <span className="max-w-[500px] truncate font-medium">
            {dateFormatter.format(row.getValue("date"))}
          </span>
        </div>
      )
    },
  },
]
