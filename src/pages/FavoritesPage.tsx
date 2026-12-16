import Text from 'antd/es/typography/Text'
import type { FC } from 'react'

import { FavoriteCard } from '@/components/FavoriteCard/FavoriteCard'
import { useFavoriteStore } from '@/stores/favorite'

export const FavoritesPage: FC = () => {
  const favorites = useFavoriteStore.getState().favorites;

  return favorites.length ? (
    favorites.map((item) => <FavoriteCard key={`${item.base}-${item.quote}`} item={item} />)
  ) : (
    <Text>No favorites yet</Text>
  )
}
