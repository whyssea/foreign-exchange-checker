import { create } from 'zustand'
import { persist } from 'zustand/middleware'

import type { Rate } from '../types'

interface FavoriteStore {
  favorites: Rate[]

  addFavorite: (newFav: Rate) => void
  removeFavorite: (v: Rate) => void
  toggleFavorite: (v: Rate) => void
}

export const isFavorite = (v: Rate) => (state: FavoriteStore) =>
  state.favorites.some((favorite) => favorite.base === v.base && favorite.quote === v.quote)
export const getFavoritesCount = (state: FavoriteStore) => state.favorites.length

export const useFavoriteStore = create<FavoriteStore>()(
  persist(
    (set) => ({
      favorites: [],
      addFavorite: (v) =>
        set((state) => {
          const isFav = isFavorite(v)(state)
          if (isFav) return state

          return { favorites: [v, ...state.favorites] }
        }),
      removeFavorite: (v) =>
        set((state) => ({ favorites: state.favorites.filter((f) => f.base !== v.base && f.quote !== v.quote) })),
      toggleFavorite: (v) =>
        set((state) => {
          const isFav = isFavorite(v)(state)

          if (isFav) {
            return { favorites: state.favorites.filter((f) => f.base !== v.base || f.quote !== v.quote) }
          } else {
            return { favorites: [v, ...state.favorites] }
          }
        }),
    }),
    {
      name: 'favorites-storage',
    }
  )
)
