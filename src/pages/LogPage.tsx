import Text from 'antd/es/typography/Text'
import type { FC } from 'react'

import { LogCard } from '@/components/LogCard/LogCard'
import { useLogStore } from '@/stores/log'

export const LogPage: FC = () => {
  const { logs } = useLogStore()
  return logs.length ? (
    logs.map((item) => <LogCard key={`${item.base}-${item.quote}-${item.datetime}`} item={item} />)
  ) : (
    <Text>No logs yet</Text>
  )
}
