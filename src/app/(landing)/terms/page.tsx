import { Metadata } from "next"

import TermsPageContent from "@/components/terms-page-content"

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL!),
  title: "Terms of Service",
}

export default function TermsPage() {
  return <TermsPageContent />
}
