import type { FC } from 'react'
import { Outlet, useNavigate, useParams } from 'react-router'
import { Header } from '../../components/Header/Header'
import { Conversion } from '../../components/Conversion'
import { Tabs } from 'antd'
import type { BaseTabsProps } from 'antd/es/tabs'
import styles from './MainLayout.module.scss'

export const MainLayout: FC = () => {
  const navigate = useNavigate()
  const { source } = useParams()

  const tabs: BaseTabsProps['items'] = [
    {
      key: 'history',
      label: 'HISTORY',
    },
    {
      key: 'compare',
      label: 'COMPARE',
    },
    {
      key: 'favorites',
      label: 'FAVORITES',
    },
    {
      key: 'log',
      label: 'LOG',
    },
  ]

  return (
    <>
      <Header />
      <div className={styles.container}>
        <Conversion />
        <Tabs
          activeKey={source}
          items={tabs}
          onChange={(path) => {
            navigate(`../${path}`)
          }}
        />
        <Outlet />
      </div>
    </>
  )
}
