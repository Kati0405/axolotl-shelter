'use client';
import Link from 'next/link';
import {
  Box,
  ImageList,
  ImageListItem,
  ImageListItemBar,
  Typography,
  useMediaQuery,
  useTheme,
  IconButton,
  Tooltip,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import NoSsr from '@mui/material/NoSsr';
import Image from 'next/image';
import { Colors } from '@/theme/mui-theme';

interface AxolotlItem {
  _id: string;
  img: string;
  name: string;
}

export default function AxolotlsManager({ items }: { items: AxolotlItem[] }) {
  const theme = useTheme();
  const isMdUp = useMediaQuery(theme.breakpoints.up('md'), { noSsr: true });
  const isSmUp = useMediaQuery(theme.breakpoints.up('sm'), { noSsr: true });
  const cols = isMdUp ? 3 : isSmUp ? 2 : 1;

  return (
    <Box>
      <Typography variant='h4' align='center'>
        Manage Axolotls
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
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                  title={
                    <Box sx={{ textAlign: 'left', width: '100%' }}>
                      {item.name}
                    </Box>
                  }
                  position='bottom'
                  actionIcon={
                    <Box sx={{ display: 'flex' }}>
                      <Tooltip title='Edit'>
                        <IconButton
                          sx={{
                            color: 'white',
                            transition: '0.2s',
                            '&:hover': {
                              color: Colors.light,
                              transform: 'scale(1.1)',
                            },
                          }}
                          aria-label={`edit ${item.name}`}
                        >
                          <EditIcon />
                        </IconButton>
                      </Tooltip>
                      <Tooltip title='Delete'>
                        <IconButton
                          sx={{
                            color: 'white',
                            transition: '0.2s',
                            '&:hover': {
                              color: Colors.muted,
                              transform: 'scale(1.1)',
                            },
                          }}
                          aria-label={`delete ${item.name}`}
                        >
                          <DeleteIcon />
                        </IconButton>
                      </Tooltip>
                    </Box>
                  }
                  actionPosition='right'
                />
              </ImageListItem>
            ))}
          </ImageList>
        </Box>
      </NoSsr>
    </Box>
  );
}
