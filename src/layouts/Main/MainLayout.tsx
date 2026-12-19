import { Badge, Tabs } from 'antd'
import type { TabsProps } from 'antd/es/tabs'
import { type FC } from 'react'
import { Outlet, useLocation, useNavigate } from 'react-router'

import { Header } from '@/components/Header/Header'
import { Convertion } from '@/features/convertion/components/Convertion/Convertion'
import { getFavoritesCount, useFavoriteStore } from '@/stores/favorite'
import { getLogsCount, useLogStore } from '@/stores/log'

import styles from './MainLayout.module.scss'

export const MainLayout: FC = () => {
  const navigate = useNavigate()
  const location = useLocation()
  const favoritesCount = useFavoriteStore(getFavoritesCount)
  const logsCount = useLogStore(getLogsCount)

  const tabs: TabsProps['items'] = [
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
      label: (
        <div>
          FAVORITES <Badge count={favoritesCount} showZero />
        </div>
      ),
    },
    {
      key: 'log',
      label: (
        <div>
          LOGS <Badge count={logsCount} showZero />
        </div>
      ),
    },
  ]

  return (
    <>
      <Header />
      <div className={styles.container}>
        <Convertion />
        <Tabs
          activeKey={location.pathname.split('/')[1] || 'history'}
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
