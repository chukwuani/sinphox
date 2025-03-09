import { Metadata } from "next"

import PrivacyPageContent from "@/components/privacy-page-content"

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL!),
  title: "Privacy Policy",
}

export default function PrivacyPage() {
  return <PrivacyPageContent />
}
