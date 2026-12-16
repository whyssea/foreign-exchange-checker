import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ConfigProvider, type ThemeConfig } from 'antd'
import { Navigate, Route, Routes } from 'react-router'

import { MainLayout } from './layouts/Main/MainLayout'
import { ComparePage } from './pages/ComparePage'
import { FavoritesPage } from './pages/FavoritesPage'
import { HistoryPage } from './pages/HistoryPage'
import { LogPage } from './pages/LogPage'

const queryClient = new QueryClient()

function App() {
  const themeConfig: ThemeConfig = {
    token: {
      colorPrimary: '#0A0A0A',
      colorBgBase: '#0A0A0A',
      colorText: '#FFFFFF',
      fontFamily: 'JetBrainsMono,Roboto,sans-serif',
    },
    components: {
      Tabs: {
        inkBarColor: '#CEF739',
        itemColor: '#FFFFFF',
        itemActiveColor: '#FFFFFF',
        itemHoverColor: '#C6C6C6',
        itemSelectedColor: '#FFFFFF',
      },
      Badge: {
        colorText: '#0A0A0A',
      },
    },
  }

  return (
    <QueryClientProvider client={queryClient}>
      <ConfigProvider theme={themeConfig}>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Navigate to="history" replace />} />
            <Route path="history" element={<HistoryPage />}></Route>
            <Route path="compare" element={<ComparePage />}></Route>
            <Route path="favorites" element={<FavoritesPage />}></Route>
            <Route path="log" element={<LogPage />}></Route>
          </Route>
        </Routes>
      </ConfigProvider>
    </QueryClientProvider>
  )
}

export default App
