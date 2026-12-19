import { StarFilled } from '@ant-design/icons'
import { Button } from 'antd'
import Text from 'antd/es/typography/Text'
import type { FC } from 'react'

import { Card } from '@/components/Card/Card'
import { useFavoriteStore } from '@/stores/favorite'
import type { Rate } from '@/types'

import styles from './CompareCard.module.scss'

interface Props {
  item: Rate
}

export const CompareCard: FC<Props> = ({ item }) => {
  const { toggleFavorite } = useFavoriteStore()

  return (
    <Card
      header={
        <Text>
          {item.base} → {item.quote}
        </Text>
      }
      body={
        <>
          <Text>{item.rate}</Text>
          <Button className={styles.button} onClick={() => toggleFavorite(item)} icon={<StarFilled />} />
        </>
      }
    ></Card>
  )
}
