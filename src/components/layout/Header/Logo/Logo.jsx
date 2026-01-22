import Link from 'next/link';
import Typography from '@mui/material/Typography';

export default function Logo() {
  return (
    <Typography
      variant='h3'
      component={Link}
      href={'/'}
      noWrap
      sx={{
        mr: 2,
        fontFamily: '"Baloo 2", system-ui, sans-serif',
        fontWeight: 700,
        letterSpacing: '0.3rem',
        color: 'inherit',
        textDecoration: 'none',
        textAlign: 'center',
        position: { xs: 'absolute', md: 'static' },
        left: { xs: '50%', md: 'auto' },
        transform: { xs: 'translateX(-50%)', md: 'none' },
      }}
    >
      Ax&Lotls
    </Typography>
  );
}
