"use client"

import { ColumnDef } from "@tanstack/react-table"
import { Deposit } from "@prisma/client"

import { DataTableColumnHeader } from "@/components/data-table-column-header"
import { currencyFormatter, dateFormatter } from "@/utils"

import { CheckCircle, Circle, CircleOff, HelpCircle, Timer } from "lucide-react"
import { Icons } from "@/components/icons"

export const statuses = [
  {
    value: "ACTIVE",
    label: "Active",
    icon: Icons.check,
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
    cell: ({ row }) => {
      const id: string = row.getValue("id")
      return (
        <div className="max-w-[500px] truncate font-medium text-sm uppercase">
          {"TXN-ID-" + id.slice(-4)}
        </div>
      )
    },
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
      <DataTableColumnHeader column={column} title="Payment Method" />
    ),
    cell: ({ row }) => {
      return (
        <div className="flex space-x-2">
          <span className="max-w-[500px] text-sm truncate font-medium">
            Card
          </span>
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
    accessorKey: "createdAt",
    header: ({ column }) => (
      <DataTableColumnHeader column={column} title="Date" />
    ),
    cell: ({ row }) => {
      return (
        <div className="flex space-x-2">
          <span className="max-w-[500px] text-sm truncate font-medium">
            {dateFormatter.format(row.getValue("createdAt"))}
          </span>
        </div>
      )
    },
  },
]
