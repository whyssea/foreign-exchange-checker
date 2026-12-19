import Text from 'antd/es/typography/Text'
import type { ReactNode } from 'react'

import styles from './CardList.module.scss'

interface Props<T> {
  items: T[]
  header: string
  subheader?: string
  countLabel: string
  cardComponent: (item: T) => ReactNode
}

export const CardList = <T,>({ items, header, subheader, countLabel, cardComponent }: Props<T>) => {
  return (
    <div className={styles.container}>
      <div className={styles.textContainer}>
        <div className={styles.headerContainer}>
          {subheader && <Text>{subheader}</Text>}
          <Text>{header}</Text>
        </div>
        {items?.length && (
          <Text>
            {items.length} {countLabel}
          </Text>
        )}
      </div>
      <div className={styles.list}>{items?.map((item) => cardComponent(item))}</div>
    </div>
  )
}
