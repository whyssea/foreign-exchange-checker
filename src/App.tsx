import { ConfigProvider, type ThemeConfig } from 'antd'
import './App.css'

function App() {
  const themeConfig: ThemeConfig = {
    token: {
      colorPrimary: '#0A0A0A',
    },
  }

  return (
    <ConfigProvider theme={themeConfig}>
      <div>start</div>
    </ConfigProvider>
  )
}

export default App
