import { Box, Button, Typography } from '@mui/material';

export default function Banner() {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: { xs: 'column', md: 'row' },
        alignItems: { xs: 'center', md: 'stretch' },
        gap: { xs: 3, md: 4 },
        p: { xs: 2, md: 4 },
      }}
    >
      <Box
        sx={{
          flex: { xs: '0 0 auto', md: '0 0 50%' },
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <Box
          component='img'
          src='/images/salamander-axolotl-drawing.png'
          alt='Axolotl in water'
          sx={{
            width: '100%',
            maxWidth: 500,
            objectFit: 'cover',
          }}
        />
      </Box>

      <Box
        sx={{
          flex: { xs: '0 0 auto', md: '1 1 auto' },
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 2,
          textAlign: { xs: 'left', md: 'left' },
        }}
      >
        <Typography variant='overline' sx={{ letterSpacing: 2 }}>
          Our motto
        </Typography>

        <Typography variant='h3' component='h2'>
          Fund the Noodles
        </Typography>

        <Typography variant='body1'>
          Axolotls had millions of years to evolve but said “nah, I’m good” and
          stayed like this. Also, they keep regenerating limbs just to flex on
          everyone else with a nervous system. If that isn’t chaotic energy
          worth supporting, what is? Please donate. Clearly they need guidance.
        </Typography>

        <Box sx={{ mt: 1 }}>
          <Button
            variant='contained'
            size='large'
            fullWidth
            sx={{ borderRadius: 0 }}
          >
            Donate to Weirdos
          </Button>
        </Box>
      </Box>
    </Box>
  );
}
