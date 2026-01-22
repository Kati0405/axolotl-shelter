'use client';

import { signIn, useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { Button, Container, Paper, Stack, Typography } from '@mui/material';

export default function LoginPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  if (status === 'loading') {
    return null;
  }

  if (session) {
    router.replace('/profile');
    return null;
  }

  const handleGoogleLogin = () => {
    signIn('google', {
      callbackUrl: '/',
    });
  };

  return (
    <Container
      maxWidth='xs'
      sx={{
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Paper elevation={3} sx={{ p: 3, borderRadius: 3, textAlign: 'center' }}>
        <Typography variant='body2' color='inherit' mb={3}>
          <b>Sign in</b>
          <br />
          to manage your favorite axolotls and adoption requests.
        </Typography>

        <Stack spacing={2}>
          <Button variant='contained' fullWidth onClick={handleGoogleLogin}>
            Continue with Google
          </Button>
        </Stack>
      </Paper>
    </Container>
  );
}
