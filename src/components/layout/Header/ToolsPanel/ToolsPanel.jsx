'use client';

import { useSession } from 'next-auth/react';
import Link from 'next/link';

import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Badge from '@mui/material/Badge';
import FavoriteIcon from '@mui/icons-material/Favorite';
import PersonIcon from '@mui/icons-material/Person';
import NotificationsIcon from '@mui/icons-material/Notifications';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';

import { Tooltip } from '@mui/material';

const navItems = [
  { label: 'Profile', href: '/profile', icon: PersonIcon },
  { label: 'Favorites', href: '/favorites', icon: FavoriteIcon },
  { label: 'Notifications', href: '/notifications', icon: NotificationsIcon },
  {
    label: 'Admin Panel',
    href: '/admin/dashboard',
    icon: AdminPanelSettingsIcon,
  },
];

export default function ToolsPanel({ favoritesCount }) {
  const { data: session } = useSession();
  const role = session?.user?.role;

  return (
    <Box sx={{ display: 'flex', gap: 2 }}>
      {navItems.map((item) => {
        const Icon = item.icon;
        const isFavorite = item.label === 'Favorites';
        const isAdminPanel = item.label === 'Admin Panel';

        if (isAdminPanel && role !== 'admin') {
          return null;
        }

        const content = isFavorite ? (
          <Badge
            badgeContent={favoritesCount}
            color='success'
            invisible={!favoritesCount}
          >
            <Icon />
          </Badge>
        ) : (
          <Icon />
        );

        return (
          <Tooltip key={item.href} title={item.label} arrow>
            <IconButton
              size='small'
              color='inherit'
              component={Link}
              href={item.href}
            >
              {content}
            </IconButton>
          </Tooltip>
        );
      })}
    </Box>
  );
}
