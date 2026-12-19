import type { FC, ReactNode } from 'react'

import styles from './Card.module.scss'

interface Props {
  header: ReactNode
  body: ReactNode
}

export const Card: FC<Props> = ({ header, body }) => {
  return (
    <div className={styles.card}>
      <div>{header}</div>
      <div>{body}</div>
    </div>
  )
}
