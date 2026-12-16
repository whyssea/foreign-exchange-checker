import { DeleteOutlined } from '@ant-design/icons'
import { Button } from 'antd'
import Text from 'antd/es/typography/Text'
import type { FC } from 'react'

import { useLogStore } from '@/stores/log'
import type { ConvertionLog } from '@/types'

import styles from './LogCard.module.scss'

interface Props {
  item: ConvertionLog
}

export const LogCard: FC<Props> = ({ item }) => {
  const { removeLog } = useLogStore()

  return (
    <div className={styles.card}>
      <Text>{item.datetime}</Text>

      <Text className={styles.title}>
        {item.base} → {item.quote}
      </Text>

      <div className={styles.amounts}>
        <Text>{item.baseAmount}</Text>
        <Text>{item.quoteAmount}</Text>
      </div>
      <Button onClick={() => removeLog(item)} icon={<DeleteOutlined />} />
    </div>
  )
}
