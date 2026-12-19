import { BASE_URL } from '@/shared/defaults'

export const getRatesByBase = async (base: string) => {
  const res = await fetch(BASE_URL + `/rates?base=${base}`)
  if (!res.ok) throw new Error('Failed to fetch rates by base')
  return await res.json()
}

export const getRatesByPeriod = async (from: string, to: string, base: string, quote: string) => {
  const res = await fetch(BASE_URL + `/rates?from=${from}&to=${to}&base=${base}&quotes=${quote}`)
  if (!res.ok) throw new Error('Failed to fetch rates by base')
  return await res.json()
}
