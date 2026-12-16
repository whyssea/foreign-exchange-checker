import { StarFilled, SwapOutlined } from '@ant-design/icons'
import { useQuery } from '@tanstack/react-query'
import { Button } from 'antd'
import Text from 'antd/es/typography/Text'
import Title from 'antd/es/typography/Title'
import { type FC, useEffect, useState } from 'react'

import { useFavoriteStore } from '@/stores/favorite'
import { isFavorite } from '@/stores/favorite'
import { useLogStore } from '@/stores/log'
import type { CurrencySrc, RateSrc } from '@/types'

import { getCurrencies, getRate } from '../../api'
import { ConvertionCard } from '../ConvertionCard/ConvertionCard'
import styles from './Convertion.module.scss'

export const Convertion: FC = () => {
  const [baseCurrency, setBaseCurrency] = useState('')
  const [quoteCurrency, setQuoteCurrency] = useState('')
  const [baseAmount, setBaseAmount] = useState('0')
  const [quoteAmount, setQuoteAmount] = useState('0')
  const [rate, setRate] = useState(0)
  const { toggleFavorite } = useFavoriteStore()
  const { addLog } = useLogStore()
  const isFav = useFavoriteStore(isFavorite({ base: baseCurrency, quote: quoteCurrency, rate }))

  const { data } = useQuery<CurrencySrc[]>({
    queryKey: ['currencies'],
    queryFn: getCurrencies,
  })

  const { data: covertionData } = useQuery<RateSrc>({
    queryKey: ['convertion', baseCurrency, quoteCurrency],
    queryFn: () => getRate(baseCurrency, quoteCurrency),
    enabled: !!baseCurrency?.length && !!quoteCurrency?.length,
  })

  const dropdownItems = data?.map((currency) => ({
    value: currency.iso_code,
    label: currency.iso_code,
  }))

  const switchCurrencies = () => {
    const oldBaseCurrency = baseCurrency
    setBaseCurrency(quoteCurrency)
    setQuoteCurrency(oldBaseCurrency)
  }

  useEffect(() => {
    if (!covertionData) return

    setRate(covertionData.rate)

    setQuoteAmount((Number(baseAmount) * covertionData.rate).toFixed(2))
  }, [covertionData])

  const onBaseAmountChange = (v: string) => {
    setBaseAmount(v)

    if (!covertionData) return

    const quoteAmount = (Number(v) * covertionData.rate).toFixed(2)
    setQuoteAmount(quoteAmount)
  }

  const onQuoteAmountChange = (v: string) => {
    setQuoteAmount(v)

    if (!covertionData) return

    const baseAmount = (Number(v) / covertionData.rate).toFixed(2)
    setBaseAmount(baseAmount)
  }

  const handleFavoriteToggle = () => {
    if (!covertionData?.rate) return

    toggleFavorite({
      base: baseCurrency,
      quote: quoteCurrency,
      rate: covertionData.rate,
    })
  }

  const handleAddLog = () => {
    if (!covertionData?.rate || (!quoteAmount && !baseAmount)) return

    addLog({
      datetime: new Date().toISOString(),
      base: baseCurrency,
      quote: quoteCurrency,
      baseAmount,
      quoteAmount,
    })
  }

  return (
    <>
      <Title level={2} className={styles.title}>
        CHECK THE RATE
      </Title>
      <div className={styles.container}>
        <ConvertionCard
          title="SEND"
          items={dropdownItems}
          currency={baseCurrency}
          amount={baseAmount}
          onCurrencyChange={setBaseCurrency}
          onAmountChange={onBaseAmountChange}
        />
        <Button onClick={switchCurrencies} icon={<SwapOutlined />}></Button>
        <ConvertionCard
          title="RECEIVE"
          items={dropdownItems}
          currency={quoteCurrency}
          amount={quoteAmount}
          onCurrencyChange={setQuoteCurrency}
          onAmountChange={onQuoteAmountChange}
        />
      </div>
      <div className={styles.bottomContainer}>
        {rate ? (
          <Text>
            1 {baseCurrency} = {rate} {quoteCurrency}
          </Text>
        ) : null}
        <div className={styles.buttonContainer}>
          <Button disabled={!covertionData?.rate} onClick={handleFavoriteToggle} icon={<StarFilled />}>
            {isFav ? 'FAVORITED' : 'FAVORITE'}
          </Button>
          <Button disabled={!covertionData?.rate || (!quoteAmount && !baseAmount)} onClick={handleAddLog}>
            LOG CONVERTION
          </Button>
        </div>
      </div>
    </>
  )
}
