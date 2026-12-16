import { BASE_URL } from '@/shared/defaults'

export const getCurrencies = async () => {
  const res = await fetch(BASE_URL + '/currencies')
  if (!res.ok) throw new Error('Failed to fetch currencies')
  return await res.json()
}

export const getRate = async (base: string, quote: string) => {
  const res = await fetch(BASE_URL + `/rate/${base}/${quote}`)
  if (!res.ok) throw new Error('Failed to fetch exchange rate')
  return await res.json()
}
