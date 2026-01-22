'use client';

import { signIn, signOut, useSession } from 'next-auth/react';
import { Button, Tooltip } from '@mui/material';
import LoginIcon from '@mui/icons-material/Login';
import LogoutIcon from '@mui/icons-material/Logout';

export default function AuthButtons() {
  const { data: session, status } = useSession();

  if (status === 'loading') {
    return null;
  }

  if (!session) {
    return (
      <Button color='secondary' onClick={() => signIn('google')}>
        <Tooltip title='Login' arrow>
          <LoginIcon />
        </Tooltip>
      </Button>
    );
  }

  return (
    <Button color='inherit' onClick={() => signOut()}>
      <Tooltip title='Logout' arrow>
        <LogoutIcon />
      </Tooltip>
    </Button>
  );
}
