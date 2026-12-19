import { useQuery } from '@tanstack/react-query'
import { type FC, useState } from 'react'

import { CardList } from '@/components/CardList/CardList'
import { CompareCard } from '@/components/CompareCard/CompareCard'
import { getRatesByBase } from '@/shared/api'
import { getRateKey } from '@/shared/utils'
import type { Rate } from '@/types'

export const ComparePage: FC = () => {
  const [baseCurrency, setBaseCurrency] = useState('usd')

  const { data } = useQuery<Rate[]>({
    queryKey: ['rates-by-base', baseCurrency],
    queryFn: () => getRatesByBase(baseCurrency),
  })

  return (
    <CardList
      items={data || []}
      header={`1,000 FROM ${baseCurrency.toUpperCase()}`}
      subheader="MULTI-CURRENCY"
      countLabel="PAIRS"
      cardComponent={(item) => <CompareCard key={getRateKey(item.base, item.quote)} item={item} />}
    />
  )
}
