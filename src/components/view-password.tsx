import { Eye, EyeOff } from "lucide-react"
import Image from "next/image"
import React from "react"

interface Props {
  showPassword: boolean
  setShowPassword: React.Dispatch<React.SetStateAction<boolean>>
}

const ViewPassword = ({ showPassword, setShowPassword }: Props) => {
  return (
    <button
      className="right-2 absolute inset-y-0 end-0 flex h-full w-9 items-center justify-center rounded-e-lg text-muted-foreground/80 outline-offset-2 transition-colors hover:text-foreground focus:z-10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring/70 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50"
      type="button"
      onClick={() => {
        setShowPassword(!showPassword)
      }}
      aria-label={showPassword ? "Hide password" : "Show password"}
      aria-pressed={showPassword}
      aria-controls="password"
    >
      {showPassword ? (
        <EyeOff size={16} strokeWidth={2} aria-hidden="true" />
      ) : (
        <Eye size={16} strokeWidth={2} aria-hidden="true" />
      )}
    </button>
  )
}

export default ViewPassword
