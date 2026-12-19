import type { FC } from 'react'

import { CardList } from '@/components/CardList/CardList'
import { FavoriteCard } from '@/components/FavoriteCard/FavoriteCard'
import { getRateKey } from '@/shared/utils'
import { useFavoriteStore } from '@/stores/favorite'

export const FavoritesPage: FC = () => {
  const favorites = useFavoriteStore.getState().favorites

  return (
    <CardList
      items={favorites || []}
      header="PINNED PAIRS"
      countLabel="FAVORITES"
      cardComponent={(item) => <FavoriteCard key={getRateKey(item.base, item.quote)} item={item} />}
    />
  )
}
