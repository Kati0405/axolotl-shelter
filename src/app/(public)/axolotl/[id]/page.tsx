import { notFound } from 'next/navigation';
import { ObjectId } from 'mongodb';
import Image from 'next/image';
import {
  Box,
  Button,
  Typography,
  Tooltip,
  Container,
  Grid,
  Paper,
  Stack,
  Divider,
} from '@mui/material';

import { getCollection } from '@/lib/db';
import { ATTRIBUTE_ICONS } from '../../../../constants/icons';

const RegenIcon = ATTRIBUTE_ICONS.regenSkill;
const AgeIcon = ATTRIBUTE_ICONS.age;
const MoodIcon = ATTRIBUTE_ICONS.mood;
const SnackIcon = ATTRIBUTE_ICONS.favoriteSnack;
const ColorIcon = ATTRIBUTE_ICONS.color;

async function getAxolotl(id: string) {
  try {
    const collection = await getCollection('axolotls');
    const doc = await collection.findOne({ _id: new ObjectId(id) });
    if (!doc) return null;
    const { _id, ...rest } = doc;
    return { ...rest, _id: _id.toString() };
  } catch {
    return null;
  }
}

export default async function AxolotlDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const ax = await getAxolotl(id);

  if (!ax) {
    notFound();
  }

  return (
    <Container
      maxWidth='md'
      sx={{
        py: { xs: 4, md: 6 },
      }}
    >
      <Paper
        elevation={3}
        sx={{
          p: { xs: 2, md: 4 },
          borderRadius: 3,
        }}
      >
        <Grid container spacing={4} alignItems='flex-start'>
          <Grid size={{ xs: 12, md: 5 }}>
            <Box
              sx={{
                position: 'relative',
                width: '100%',
                aspectRatio: '4 / 3',
                borderRadius: 0,
                overflow: 'hidden',
              }}
            >
              <Image
                src={ax.img}
                alt={ax.name}
                fill
                sizes='(max-width: 900px) 100vw, 50vw'
                style={{ objectFit: 'cover' }}
              />
            </Box>
          </Grid>

          <Grid size={{ xs: 12, md: 7 }}>
            <Stack spacing={2}>
              <Typography variant='h4' component='h1'>
                {ax.name}
              </Typography>

              <Typography variant='body1'>{ax.description}</Typography>

              <Button
                variant='contained'
                size='large'
                sx={{ mt: 1, borderRadius: 0 }}
                fullWidth
              >
                Adopt this noodle
              </Button>

              <Divider sx={{ my: 2 }} />

              <Stack direction='column' flexWrap='wrap' spacing={2}>
                <Tooltip title='Color' arrow placement='left-start'>
                  <Stack
                    direction='row'
                    spacing={1}
                    alignItems='center'
                    sx={{ minWidth: 140 }}
                  >
                    <ColorIcon fontSize='small' />
                    <Typography variant='body2'>
                      {ax.color
                        ? ax.color.charAt(0).toUpperCase() + ax.color.slice(1)
                        : '—'}
                    </Typography>
                  </Stack>
                </Tooltip>
                <Tooltip title='Age' arrow placement='left-start'>
                  <Stack
                    direction='row'
                    spacing={1}
                    alignItems='center'
                    sx={{ minWidth: 140 }}
                  >
                    <AgeIcon fontSize='small' />
                    <Typography variant='body2'>{ax.age ?? '—'}</Typography>
                  </Stack>
                </Tooltip>

                <Tooltip title='Mood' arrow placement='left-start'>
                  <Stack
                    direction='row'
                    spacing={1}
                    alignItems='center'
                    sx={{ minWidth: 140 }}
                  >
                    <MoodIcon fontSize='small' />
                    <Typography variant='body2'>{ax.mood ?? '—'}</Typography>
                  </Stack>
                </Tooltip>

                <Tooltip title='Favorite snack' arrow placement='left-start'>
                  <Stack
                    direction='row'
                    spacing={1}
                    alignItems='center'
                    sx={{ minWidth: 140 }}
                  >
                    <SnackIcon fontSize='small' />
                    <Typography variant='body2'>{ax.favoriteSnack ?? '—'}</Typography>
                  </Stack>
                </Tooltip>

                <Tooltip
                  title='Regeneration skill'
                  arrow
                  placement='left-start'
                >
                  <Stack
                    direction='row'
                    spacing={1}
                    alignItems='center'
                    sx={{ minWidth: 160 }}
                  >
                    <RegenIcon fontSize='small' />
                    <Typography variant='body2'>{ax.regenSkill ?? '—'}</Typography>
                  </Stack>
                </Tooltip>
              </Stack>
            </Stack>
          </Grid>
        </Grid>
      </Paper>
    </Container>
  );
}
