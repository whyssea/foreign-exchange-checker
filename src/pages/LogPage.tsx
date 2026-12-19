import type { FC } from 'react'

import { CardList } from '@/components/CardList/CardList'
import { LogCard } from '@/components/LogCard/LogCard'
import { useLogStore } from '@/stores/log'

export const LogPage: FC = () => {
  const { logs } = useLogStore()

  return (
    <CardList
      items={logs || []}
      header="CONVERSION LOG"
      countLabel="LOGGED"
      cardComponent={(item) => <LogCard key={`${item.base}-${item.quote}-${item.datetime}`} item={item} />}
    />
  )
}
