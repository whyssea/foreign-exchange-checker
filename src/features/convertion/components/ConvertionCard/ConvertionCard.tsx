import { Input, Select, type SelectProps } from 'antd'
import Text from 'antd/es/typography/Text'
import { type FC } from 'react'

import styles from './ConvertionCard.module.scss'

interface Props {
  title: string
  items: SelectProps['options']
  currency: string
  amount?: string
  onCurrencyChange: (value: string) => void
  onAmountChange: (value: string) => void
}

export const ConvertionCard: FC<Props> = ({ title, items, currency, amount, onCurrencyChange, onAmountChange }) => {
  const handleChange = (v: string) => {
    onCurrencyChange(v)
  }

  const handleAmountChange = (v: string) => {
    const reg = /^\d*(\.\d*)?$/
    console.info(v)
    if (reg.test(v) || v === '') {
      onAmountChange(v)
    }
  }

  return (
    <div className={styles.container}>
      <Text>{title}</Text>
      <div className={styles.dropdownContainer}>
        <Input value={amount} variant="borderless" onChange={(e) => handleAmountChange(e.target.value)}></Input>
        <Select
          style={{ width: 96 }}
          options={items}
          value={currency}
          onChange={handleChange}
          placement="bottomRight"
          showSearch={{
            filterOption: (input, option) =>
              (option?.label?.toString() ?? '').toLowerCase().includes(input.toLowerCase()),
          }}
          allowClear
        />
      </div>
    </div>
  )
}
