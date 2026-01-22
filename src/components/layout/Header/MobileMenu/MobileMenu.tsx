'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Box,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Divider,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
} from '@mui/material';
import { Menu as MenuIcon, ExpandMore } from '@mui/icons-material';

import { pages, submenu } from '@/constants/data';
import { getHrefForPage } from '@/utils/utils';

function MobileMenu() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const toggleDrawer = (newOpen: boolean) => () => {
    setOpen(newOpen);
  };

  const DrawerList = (
    <Box sx={{ width: 250 }} role='presentation'>
      <List>
        {pages.map((page) => {
          if (page !== 'Stories') {
            const href = getHrefForPage(page);
            const isActive = pathname === href;

            return (
              <Box key={page}>
                <ListItem disablePadding>
                  <ListItemButton
                    component={Link}
                    href={href}
                    onClick={toggleDrawer(false)}
                    selected={isActive}
                  >
                    <ListItemText primary={page} />
                  </ListItemButton>
                </ListItem>
                <Divider />
              </Box>
            );
          }

          // Stories → акордеон з підменю
          return (
            <Box key={page}>
              <Accordion
                disableGutters
                square
                elevation={0}
                sx={{ bgcolor: 'transparent' }}
              >
                <AccordionSummary
                  expandIcon={<ExpandMore />}
                  aria-controls='stories-content'
                  id='stories-header'
                >
                  <Typography>Stories</Typography>
                </AccordionSummary>
                <AccordionDetails sx={{ p: 0 }}>
                  <List component='div' disablePadding>
                    {submenu.map((sub) => (
                      <ListItem key={sub} disablePadding sx={{ pl: 4 }}>
                        <ListItemButton
                          // TODO: коли будуть реальні роутіки під сторіс —
                          // component={Link} href={...}
                          onClick={toggleDrawer(false)}
                        >
                          <ListItemText primary={sub} />
                        </ListItemButton>
                      </ListItem>
                    ))}
                  </List>
                </AccordionDetails>
              </Accordion>
              <Divider />
            </Box>
          );
        })}
      </List>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex' }}>
      <IconButton
        size='large'
        aria-label='open menu'
        onClick={toggleDrawer(true)}
        color='inherit'
      >
        <MenuIcon />
      </IconButton>
      <Drawer open={open} onClose={toggleDrawer(false)}>
        {DrawerList}
      </Drawer>
    </Box>
  );
}

export default MobileMenu;
