'use client';

import Banner from '@/components/home/Banner/Banner';
import Gallery from '@/components/home/Gallery/Gallery';
import { useFavorites } from '@/context/FavoritesContext';

function App() {
  const { favorites, toggleFavorite } = useFavorites();

  return (
    <>
      <Banner />
      <Gallery favorites={favorites} onFavoriteClick={toggleFavorite} />
    </>
  );
}

export default App;
