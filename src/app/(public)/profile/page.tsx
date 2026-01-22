'use client';

import { useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import {
  Avatar,
  Box,
  Container,
  Paper,
  Stack,
  Typography,
  Badge,
} from '@mui/material';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import { useFavorites } from '@/context/FavoritesContext';

export default function ProfilePage() {
  const { data: session, status } = useSession();
  const { favorites } = useFavorites();
  const router = useRouter();
  const role = session?.user?.role;

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.replace('/login');
    }
  }, [status, router]);

  if (status === 'loading') {
    return (
      <Container maxWidth='sm' sx={{ py: 6 }}>
        <Typography>Loading profile...</Typography>
      </Container>
    );
  }

  if (status === 'unauthenticated') {
    return null;
  }

  const user = session?.user;

  return (
    <Container maxWidth='sm' sx={{ py: 6 }}>
      <Paper elevation={3} sx={{ p: 3, borderRadius: 3 }}>
        <Stack spacing={3} alignItems='center'>
          <Badge
            badgeContent={role === 'admin' ? <AdminPanelSettingsIcon /> : 0}
          >
            <Avatar
              src={user?.image ?? undefined}
              alt={user?.name ?? user?.email ?? 'User'}
              sx={{ width: 80, height: 80 }}
            />
          </Badge>
          <Box textAlign='center'>
            <Typography variant='h5'>
              {user?.name || 'Axolotl enjoyer'}
            </Typography>
            <Typography variant='body2' color='text.secondary'>
              {user?.email}
            </Typography>
          </Box>

          <Box
            sx={{
              display: 'flex',
              gap: 4,
              justifyContent: 'center',
              mt: 1,
            }}
          >
            <Box textAlign='center'>
              <Typography variant='h6'>{favorites.length}</Typography>
              <Typography variant='body2' color='text.secondary'>
                Favorite axolotls
              </Typography>
            </Box>
          </Box>
        </Stack>
      </Paper>
    </Container>
  );
}
