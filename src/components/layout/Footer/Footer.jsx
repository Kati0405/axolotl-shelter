'use client';
import { Box, Typography, List, ListItem, ListItemText } from '@mui/material';
import { useTheme } from '@mui/material/styles';

import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import InstagramIcon from '@mui/icons-material/Instagram';

export default function Footer() {
  const theme = useTheme();
  return (
    <Box
      sx={{
        color: 'white',
        backgroundColor: theme.palette.primary.light,
        display: 'flex',
        flexDirection: { xs: 'column', md: 'row' },
        gap: { xs: 3, md: 4 },
        p: { xs: 4, md: 4 },
      }}
    >
      <Box
        sx={{
          flex: { xs: '0 0 auto', md: '0 0 50%' },
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <Typography
          variant='h6'
          component='h5'
          sx={{ textTransform: 'uppercase' }}
        >
          About us
        </Typography>
        <Typography variant='body2'>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
          minim veniam, quis nostrud exercitation ullamco laboris nisi ut
          aliquip ex ea commodo consequat.
        </Typography>
        <Box sx={{ display: 'flex', flexDirection: 'row', gap: 2, pt: 2 }}>
          <FacebookIcon />
          <TwitterIcon />
          <InstagramIcon />
        </Box>
      </Box>
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          gap: 3,
        }}
      >
        <Box>
          <Typography
            variant='h6'
            component='h5'
            sx={{ textTransform: 'uppercase', pl: 2 }}
          >
            Information
          </Typography>
          <List>
            <ListItem>
              <ListItemText>Lorem Ipsum</ListItemText>
            </ListItem>
            <ListItem>
              <ListItemText>Privacy & Policy</ListItemText>
            </ListItem>
            <ListItem>
              <ListItemText>Terms & Conditions</ListItemText>
            </ListItem>
          </List>
        </Box>
        <Box>
          <Typography
            variant='h6'
            component='h5'
            sx={{ textTransform: 'uppercase', pl: 2 }}
          >
            My account
          </Typography>
          <List>
            <ListItem>
              <ListItemText>Initiativities & Projects</ListItemText>
            </ListItem>
            <ListItem>
              <ListItemText>Favorite animals</ListItemText>
            </ListItem>
            <ListItem>
              <ListItemText>My account</ListItemText>
            </ListItem>
          </List>
        </Box>
      </Box>
    </Box>
  );
}
