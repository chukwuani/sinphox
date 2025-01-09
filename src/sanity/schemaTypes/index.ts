import { type SchemaTypeDefinition } from "sanity"

import { blockContentType } from "./blockContentType"
import { privacyType } from "./privacyType"
import { termsType } from "./termsType"
import { newsletterType } from "./newsletterType"
import { contactSalesType } from "./contactSalesType"
import { reservationType } from "./reservationType"

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    blockContentType,
    privacyType,
    termsType,
    newsletterType,
    contactSalesType,
    reservationType,
  ],
}
