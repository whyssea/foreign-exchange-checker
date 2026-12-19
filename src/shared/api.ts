import { BASE_URL } from '@/shared/defaults'

export const getRatesByBase = async (base: string) => {
  const res = await fetch(BASE_URL + `/rates?base=${base}`)
  if (!res.ok) throw new Error('Failed to fetch rates by base')
  return await res.json()
}
