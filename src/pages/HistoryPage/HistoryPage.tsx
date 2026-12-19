import { Area } from '@ant-design/charts'
import { CaretDownOutlined, CaretUpOutlined } from '@ant-design/icons'
import { useQuery } from '@tanstack/react-query'
import { Card, Segmented, Spin, Statistic, type StatisticProps } from 'antd'
import Text from 'antd/es/typography/Text'
import { format, sub } from 'date-fns'
import { type FC, useEffect, useState } from 'react'

import { getRatesByPeriod } from '@/shared/api'
import { DATE_FORMAT } from '@/shared/defaults'
import { useCurrencytore } from '@/stores/currency'
import type { Rate } from '@/types'

import styles from './HistoryPage.module.scss'

type Statistic = StatisticProps & {
  key: string
}

// todo: check id api can return date with time
export const HistoryPage: FC = () => {
  const { base, quote } = useCurrencytore()
  const [period, setPeriod] = useState<{ from: string; to: string }>({
    from: format(sub(Date.now(), { days: 1 }), DATE_FORMAT),
    to: format(Date.now(), DATE_FORMAT),
  })
  const [statistics, setStatistics] = useState<Statistic[]>([
    {
      key: 'open',
      title: 'OPEN',
      value: 0,
      precision: 4,
    },
    {
      key: 'last',
      title: 'LAST',
      value: 0,
      precision: 4,
    },
    {
      key: 'change',
      title: 'CHANGE',
      value: 0,
      precision: 4,
    },
    {
      key: 'percent-change',
      title: '% CHANGE',
      value: 0,
      precision: 2,
      suffix: '%',
    },
  ])
  const { data, isPending } = useQuery<Rate[]>({
    queryKey: ['currency-by-period', period?.from, period?.to, base, quote],
    queryFn: () => getRatesByPeriod(period!.from, period!.to, base, quote),
    enabled: !!(period && base?.length && quote?.length),
  })

  const periodOptions = ['1D', '1W', '1M', '1Y', '5Y']

  useEffect(() => {
    if (!data) return

    const openRate = data[0]?.rate ?? 0
    const lastRate = data.length ? (data[data.length - 1]?.rate ?? 0) : 0
    const rateChange = openRate - lastRate
    const rateChangePercent = (rateChange / lastRate) * 100

    const newStatistics = statistics.map((st) => {
      switch (st.key) {
        case 'open':
          return { ...st, value: openRate }
        case 'last':
          return { ...st, value: lastRate }
        case 'change':
          return {
            ...st,
            value: rateChange,
            prefix: rateChange >= 0 && '+',
            styles: { content: { color: rateChange >= 0 ? '#42eb05' : '#ff4141' } },
          }
        case 'percent-change':
          return {
            ...st,
            value: rateChangePercent,
            styles: { content: { color: rateChangePercent >= 0 ? '#42eb05' : '#ff4141' } },
            prefix:
              rateChangePercent >= 0 ? (
                <>
                  <CaretUpOutlined /> +
                </>
              ) : (
                <CaretDownOutlined />
              ),
          }
        default:
          return st
      }
    })
    setStatistics(newStatistics)
  }, [data])

  const onSegmentChange = (v: string) => {
    const toDate = Date.now()
    let fromDate: Date | null = null

    switch (v) {
      case '1D':
        fromDate = sub(toDate, { days: 1 })
        break
      case '1W':
        fromDate = sub(toDate, { weeks: 1 })
        break
      case '1M':
        fromDate = sub(toDate, { months: 1 })
        break
      case '1Y':
        fromDate = sub(toDate, { years: 1 })
        break
      case '5Y':
        fromDate = sub(toDate, { years: 5 })
        break
      default:
        break
    }

    if (fromDate) {
      setPeriod({
        from: format(fromDate, DATE_FORMAT),
        to: format(toDate, DATE_FORMAT),
      })
    }
  }

  return (
    <>
      <div className={styles.headerContainer}>
        <div className={styles.statistics}>
          {statistics.map(({ key, ...st }) => (
            <Card>
              <Statistic {...st} />
            </Card>
          ))}
        </div>
        <Segmented<string> options={periodOptions} onChange={onSegmentChange} />
      </div>

      {isPending ? (
        <Spin />
      ) : (
        data?.length && (
          <Card>
            <Text>
              {base}/{quote}
            </Text>
            <Area
              data={data}
              xField={(d: Rate) => new Date(d.date!)}
              yField="rate"
              shapeField="smooth"
              style={{
                fill: 'linear-gradient(-90deg, rgba(206, 247, 57, 0) 0%, rgba(206, 247, 57, 0.04) 35%, rgba(206, 247, 57, 0.18) 70%, rgba(206, 247, 57, 0.45) 100%)',
                opacity: 0.7,
              }}
              axis={{
                x: {
                  labelFill: '#9D9D9D',
                  titleFill: '#9D9D9D',
                },
                y: {
                  labelFill: '#9D9D9D',
                  titleFill: '#9D9D9D',
                },
              }}
              line={{
                style: {
                  stroke: '#CEF739',
                  strokeWidth: 2,
                },
              }}
            />
          </Card>
        )
      )}
    </>
  )
}
