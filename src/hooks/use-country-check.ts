"use client"

import { useState, useEffect } from "react"

export function useCountryCheck() {
  const [isNigeria, setIsNigeria] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function checkIfNigeria() {
      try {
        // Check if we've already determined this recently (within 24 hours)
        const storedCheck = localStorage.getItem("isNigeria")
        const checkedAt = localStorage.getItem("countryCheckedAt")
        const now = Date.now()

        if (
          storedCheck !== null &&
          checkedAt &&
          now - parseInt(checkedAt) < 24 * 60 * 60 * 1000
        ) {
          setIsNigeria(storedCheck === "true")
          setLoading(false)
          return
        }

        // Use a free IP geolocation API
        const response = await fetch("https://ipapi.co/json/")

        const data = await response.json()

        // Check if user is in Nigeria (NG)
        const userInNigeria = data.country_code === "NG"
        setIsNigeria(userInNigeria)

        // Cache the result
        localStorage.setItem("isNigeria", userInNigeria.toString())
        localStorage.setItem("countryCheckedAt", now.toString())
      } catch (error) {
        console.error("Error detecting country:", error)
        setIsNigeria(false) // Default to non-Nigeria (USD pricing)
      } finally {
        setLoading(false)
      }
    }

    checkIfNigeria()
  }, [])

  return { isNigeria, loading }
}
