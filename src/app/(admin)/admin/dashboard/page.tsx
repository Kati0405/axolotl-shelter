'use client';

import { Box, Grid, Paper, Typography } from '@mui/material';

export default function DashboardPage() {
  const stats = [
    { label: 'Available axolotls', value: 0 },
    { label: 'Reserved', value: 0 },
    { label: 'Adopted', value: 0 },
    { label: 'Pending requests', value: 0 },
  ];

  return (
    <Box>
      <Typography variant='h4' gutterBottom>
        Dashboard
      </Typography>

      <Grid container spacing={3}>
        {stats.map((stat) => (
          <Grid size={{ xs: 12, sm: 6, md: 3 }} key={stat.label}>
            <Paper
              elevation={3}
              sx={{ p: 2, display: 'flex', flexDirection: 'column', gap: 1 }}
            >
              <Typography variant='subtitle2' color='text.secondary'>
                {stat.label}
              </Typography>
              <Typography variant='h5'>{stat.value}</Typography>
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
