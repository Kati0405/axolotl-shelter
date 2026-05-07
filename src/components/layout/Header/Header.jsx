'use client';

import { AppBar, Container, Toolbar } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';

import MobileMenu from './MobileMenu/MobileMenu';
import DesktopMenu from './DesktopMenu/DesktopMenu';
import Logo from './Logo/Logo';
import ToolsPanel from './ToolsPanel/ToolsPanel';
import { useFavorites } from '@/context/FavoritesContext';
import AuthButtons from './AuthButtons/AuthButtons';

export default function Header() {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up('md'), { noSsr: true });

  const { favorites } = useFavorites();

  const favoritesCount = favorites.length;

  return (
    <AppBar position='static' sx={{ bgcolor: theme.palette.primary.light }}>
      <Container maxWidth='xl'>
        <Toolbar
          disableGutters
          sx={{
            justifyContent: 'space-between',
            gap: 2,
            position: 'relative',
          }}
        >
          {!isDesktop && <MobileMenu />}
          <Logo />
          {isDesktop && (
            <>
              <DesktopMenu />
              <ToolsPanel favoritesCount={favoritesCount} />
            </>
          )}
          <AuthButtons />
        </Toolbar>
      </Container>
    </AppBar>
  );
}
