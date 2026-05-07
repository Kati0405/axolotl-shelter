'use client';
import {
  Box,
  ImageList,
  ImageListItem,
  ImageListItemBar,
  Typography,
  useMediaQuery,
  useTheme,
  IconButton,
} from '@mui/material';

import FavoriteIcon from '@mui/icons-material/Favorite';
import Image from 'next/image';
import Link from 'next/link';
import NoSsr from '@mui/material/NoSsr';

import { useFavorites } from '@/context/FavoritesContext';
import { Colors } from '@/theme/mui-theme';

export default function Gallery({ items = [] }) {
  const theme = useTheme();
  const isMdUp = useMediaQuery(theme.breakpoints.up('md'), { noSsr: true });
  const isSmUp = useMediaQuery(theme.breakpoints.up('sm'), { noSsr: true });
  const cols = isMdUp ? 3 : isSmUp ? 2 : 1;

  const { favorites, toggleFavorite } = useFavorites();

  return (
    <Box sx={{ textAlign: 'center' }}>
      <Typography variant='h4' component='h2'>
        Waiting for you
      </Typography>
      <NoSsr>
        <Box sx={{ overflowY: 'scroll', p: 4 }}>
          <ImageList variant='masonry' cols={cols} gap={8}>
            {items.map((item) => (
              <ImageListItem key={item._id}>
                <Link href={`/axolotl/${item._id}`}>
                  <Image
                    src={item.img}
                    alt={item.name}
                    style={{ width: '100%', height: 'auto' }}
                    width={500}
                    height={300}
                  />
                </Link>
                <ImageListItemBar
                  sx={{
                    background:
                      'linear-gradient(to bottom, rgba(0,0,0,0.7) 0%, ' +
                      'rgba(0,0,0,0.3) 60%, rgba(0,0,0,0) 100%)',
                  }}
                  title={item.name}
                  position='bottom'
                  actionIcon={
                    <IconButton
                      sx={{
                        color: favorites.some((f) => f.id === item._id)
                          ? Colors.light
                          : Colors.white,
                      }}
                      aria-label={`favourite ${item.name}`}
                      onClick={() => toggleFavorite({ id: item._id, name: item.name })}
                    >
                      <FavoriteIcon />
                    </IconButton>
                  }
                  actionPosition='left'
                />
              </ImageListItem>
            ))}
          </ImageList>
        </Box>
      </NoSsr>
    </Box>
  );
}
