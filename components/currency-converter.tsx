"use client"

import { useState, useEffect } from "react"

const exchangeRates = {
  ZMW: 1,
  USD: 0.037, // 1 ZMW = 0.037 USD (approximate)
  EUR: 0.034, // 1 ZMW = 0.034 EUR (approximate)
  ZAR: 0.67, // 1 ZMW = 0.67 ZAR (approximate)
  
}

const currencySymbols = {
  ZMW: "ZMW",
  USD: "$",
  EUR: "€",
  ZAR: "R",
  
}

export function convertPrice(priceInZMW: number | string, targetCurrency: string): string {
  const numericPrice =
    typeof priceInZMW === "string" ? Number.parseFloat(priceInZMW.replace(/[^\d.]/g, "")) : priceInZMW

  if (targetCurrency === "ZMW") {
    return `ZMW ${numericPrice.toFixed(0)}`
  }

  const rate = exchangeRates[targetCurrency as keyof typeof exchangeRates]
  if (!rate) return `ZMW ${numericPrice.toFixed(0)}`

  const convertedPrice = numericPrice * rate
  const symbol = currencySymbols[targetCurrency as keyof typeof currencySymbols]

  if (targetCurrency === "USD" || targetCurrency === "EUR") {
    return `${symbol}${convertedPrice.toFixed(2)}`
  } else {
    return `${symbol}${convertedPrice.toFixed(0)}`
  }
}

export function useCurrency() {
  const [currency, setCurrency] = useState("ZMW")

  useEffect(() => {
    const savedCurrency = localStorage.getItem("selectedCurrency")
    if (savedCurrency) {
      setCurrency(savedCurrency)
    }
  }, [])

  const updateCurrency = (newCurrency: string) => {
    setCurrency(newCurrency)
    localStorage.setItem("selectedCurrency", newCurrency)
  }

  return { currency, updateCurrency }
}
