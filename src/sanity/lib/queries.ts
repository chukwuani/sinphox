import { groq } from "next-sanity"

export const PRIVACY_QUERY = groq`*[_type == "privacy"][0]{
  title,
  body,
  publishedAt
}`

export const TERMS_QUERY = groq`*[_type == "terms"][0]{
  title,
  body,
  publishedAt
}`
