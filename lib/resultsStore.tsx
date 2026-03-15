"use client"

import type React from "react"
import { createContext, useContext, useEffect, useMemo, useState } from "react"

export type ResultsPayload = {
  responses: any
  results: {
    scores: any
    constraints: any
    tensions: any[]
    innovation?: any
  }
}

type ResultsStore = {
  payload: ResultsPayload | null
  setPayload: (p: ResultsPayload) => void
  clear: () => void
}

const STORAGE_KEY = "careonyx_report_payload_v1"

const Ctx = createContext<ResultsStore | null>(null)

export function ResultsProvider({ children }: { children: React.ReactNode }) {
  const [payload, setPayloadState] = useState<ResultsPayload | null>(null)

  // Load once
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY)
      if (raw) setPayloadState(JSON.parse(raw))
    } catch {
      // ignore
    }
  }, [])

  // Persist on change
  useEffect(() => {
    try {
      if (payload) sessionStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
      else sessionStorage.removeItem(STORAGE_KEY)
    } catch {
      // ignore
    }
  }, [payload])

  const value = useMemo<ResultsStore>(
    () => ({
      payload,
      setPayload: (p) => setPayloadState(p),
      clear: () => setPayloadState(null),
    }),
    [payload],
  )

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useResultsStore() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error("useResultsStore must be used within ResultsProvider")
  return ctx
}
