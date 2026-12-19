export interface CurrencySrc {
  iso_code: string
  iso_numeric: string
  name: string
  symbol: string
  type: 'currency'
}

export interface RateSrc {
  rate: number
}

export interface Rate {
  base: string
  quote: string
  rate: number
  date?: string
}

export interface ConvertionLog {
  datetime: string
  base: string
  quote: string
  baseAmount: string
  quoteAmount: string
}
