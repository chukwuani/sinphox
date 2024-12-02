import { Decimal } from "@prisma/client/runtime/library"

// User status types
type DepositStatus = "ACTIVE" | "PENDING" | "COMPLETED" | "CANCELLED"

// Deposit interface
export interface Deposit {
  id: string
  amount: Decimal
  status: DepositStatus
  createdAt: Date
  updatedAt: Date
  userId: string
  planId: string
}

// Main user interface
export interface User {
  id: string
  email: string
  externalId: string
  username: string
  createdAt: Date
  updatedAt: Date
  balance: Decimal
  totalBonus: Decimal
  referralCode: string
}

export interface UserDashboard {
  id: string
  email: string
  externalId: string
  username: string
  createdAt: Date
  updatedAt: Date
  balance: Decimal
  totalBonus: Decimal
  referralCode: string
  deposits: Deposit[]
  referredUsers: User[]
}
