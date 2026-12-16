import { create } from 'zustand'
import { persist } from 'zustand/middleware'

import type { ConvertionLog } from '../types'

interface LogsStore {
  logs: ConvertionLog[]

  addLog: (newFav: ConvertionLog) => void
  removeLog: (v: ConvertionLog) => void
}

export const getLogsCount = (state: LogsStore) => state.logs.length

export const useLogStore = create<LogsStore>()(
  persist(
    (set) => ({
      logs: [],
      addLog: (v) => set((state) => ({ logs: [v, ...state.logs] })),
      removeLog: (v) => set((state) => ({ logs: state.logs.filter((f) => JSON.stringify(f) !== JSON.stringify(v)) })),
    }),
    {
      name: 'logs-storage',
    }
  )
)
