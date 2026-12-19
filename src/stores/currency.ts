import { create } from 'zustand'

interface CurrencyStore {
  base: string
  quote: string

  setBase: (v: string) => void
  setQuote: (v: string) => void
}

export const useCurrencytore = create<CurrencyStore>()((set) => ({
  base: '',
  quote: '',
  setBase: (base) => set({ base }),
  setQuote: (quote) => set({ quote }),
}))
