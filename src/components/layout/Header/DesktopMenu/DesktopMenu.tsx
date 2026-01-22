'use client';

import { useState, MouseEvent } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Box, Menu, MenuItem, Button } from '@mui/material';
import ExpandMore from '@mui/icons-material/ExpandMore';

import { pages, submenu } from '@/constants/data';
import { getHrefForPage } from '@/utils/utils';

function DesktopMenu() {
  const pathname = usePathname();

  const [storiesAnchorEl, setStoriesAnchorEl] =
    useState<HTMLButtonElement | null>(null);

  const handleStoriesClickDesktop = (event: MouseEvent<HTMLButtonElement>) => {
    setStoriesAnchorEl(event.currentTarget);
  };

  const handleStoriesCloseDesktop = () => {
    setStoriesAnchorEl(null);
  };

  return (
    <Box
      sx={{
        flexGrow: 1,
        display: 'flex',
        justifyContent: 'center',
        gap: 2,
      }}
    >
      {pages.map((page) =>
        page === 'Stories' ? (
          <Box key={page} sx={{ display: 'flex', alignItems: 'center' }}>
            <Button
              sx={{ textTransform: 'none', color: 'inherit' }}
              onClick={handleStoriesClickDesktop}
              endIcon={<ExpandMore />}
            >
              Stories
            </Button>
            <Menu
              anchorEl={storiesAnchorEl}
              open={Boolean(storiesAnchorEl)}
              onClose={handleStoriesCloseDesktop}
              anchorOrigin={{
                vertical: 'bottom',
                horizontal: 'center',
              }}
              transformOrigin={{
                vertical: 'top',
                horizontal: 'center',
              }}
            >
              {submenu.map((sub) => (
                <MenuItem key={sub} onClick={handleStoriesCloseDesktop}>
                  {sub}
                </MenuItem>
              ))}
            </Menu>
          </Box>
        ) : (
          (() => {
            const href = getHrefForPage(page);
            const isActive = pathname === href;

            return (
              <Button
                key={page}
                component={Link}
                href={href}
                sx={{
                  textTransform: 'none',
                  color: isActive ? 'secondary.main' : 'inherit',
                  fontWeight: isActive ? 600 : 400,
                }}
              >
                {page}
              </Button>
            );
          })()
        )
      )}
    </Box>
  );
}
export default DesktopMenu;
